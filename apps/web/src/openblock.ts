import { ARCHIVE_MIME, archiveName, envelope, isEnvelope, isProjectToolbarState, isCaseOpenResult, isWebImportRequest } from './editor-protocol';
import { projectMaxBytes, projectTooLarge } from './ide-config';
import { importFileAccept } from './project-import';
import type { CaseOpenRequest, CaseOpenResult, EditorSnapshot, ProjectArchive, WebImportRequest } from './editor-protocol';
import { installDeviceMetadata } from './extensions/aijite';
import { installExtensionAdapter } from './extensions/adapter';
import type { ExtensionAdapter } from './extensions/adapter';
import { CUSTOM_MODULE_ID } from './extensions/custom-module-definition';
import { makeLibraryRenderer } from './extensions/library';
import { nativeProjectToolbar } from './native-project-toolbar';
import { createNativeLink, nativeHardware } from './native-hardware';
import { buildModuleIds, controllerIds } from './extensions/catalog';
import { ModeController } from './mode-controller';
import { modeUi } from './mode-ui';
import { installSaveShortcut } from './save-shortcut';
import { PaletteSearch } from './palette-search';
import { SEARCH_CATEGORY } from './palette-index';
import { addEditorMetadata, readEditorMetadata, defaultEditorMetadata, readProjectModuleReferences, newProjectArchive, archiveWithoutController } from './editor-archive';
import { MindplusDocumentSession } from './mindplus-document/session.ts';
import { analyzeCompleteImport } from './mindplus-document/session.ts';
import { selectImportPage } from './project-import';
import { WebProjectHost, type WebPreparedProject } from './extensions/mindplus-web/project-host';
import { packProjectProjection } from './mindplus-document/archive';
import type { PageId } from './mindplus-document/types.ts';
import{CppPreviewController}from'./cpp-preview-controller';
import{cppTypeEditor,CPP_TYPE_EVENT}from'./compat/cpp/type-editor';
import cppDefinition from'../vendor/mindplus/cpp-definition-set.json' with{type:'json'};
import cppBlockDefinitions from'../vendor/mindplus/cpp-core-ui.json' with{type:'json'};
import { ToolboxPresentation, uploadOnlyBoards } from './extensions/toolbox-presentation';
import { executionGraphs, unsafeStageOpcode } from './extensions/stage-execution';
import { brandMessages, DEFAULT_PROJECT_TITLE } from './branding';
import { casesApi } from './cases-api';
import { CaseLibraryModel, makeCaseLibraryRenderer } from './case-library';
import './case-library.css';
import { IdeCompletionController } from './blocksense/integrations/ide-web/src/index';
import { shouldShowNativeAlert } from './blocksense/integrations/ide-web/src/native-alerts';
import './blocksense/integrations/ide-web/src/style.css';
import completionRuntimeManifest from '../../../.runtime/web-openblock/openblock-vendor/manifest.json';

interface GuiState {
  projectChanged: boolean;
  projectTitle: string;
  projectState: { loadingState: string };
  vmStatus: { running: boolean };
  mode?: { isFullScreen: boolean; isPlayerOnly: boolean };
  modals?: Record<string, boolean>;
  code: { codeEditorValue: string };
}

interface GuiStore {
  getState(): { scratchGui: GuiState; locales?: { locale: string; messages: Record<string, string> } };
  subscribe(listener: () => void): () => void;
  dispatch(action: { type: string; [name: string]: unknown }): void;
}

interface OpenBlockVm {
  runtime: any;
  loadProject(bytes: ArrayBuffer): Promise<void>;
  saveProjectSb3(): Promise<Blob>;
  toJSON(): string;
  greenFlag(): void;
  stopAll(): void;
  emitWorkspaceUpdate():void;
  setEditingTarget(id:string):void;
  on(event: string, listener: () => void): void;
}

const upstream = window as unknown as {
  GUI?: { default: unknown; AppStateHOC(component: unknown): unknown; setAppElement(element: HTMLElement): void };
  React?: { createElement(component: unknown, props: object): unknown };
  ReactDOM?: { render(element: unknown, container: HTMLElement): { store: GuiStore } };
};

function defaultTitle() {
  const locales = store?.getState().locales;
  return brandMessages(locales?.messages, locales?.locale ?? navigator.language)[DEFAULT_PROJECT_TITLE];
}
const origin = window.location.origin;
const projectAction = 'scratch-gui/project-state/';
const modalAction = 'scratch-gui/modals/';
const bootMessage = document.getElementById('boot-message')!;
let vm: OpenBlockVm;
let store: GuiStore;
let defaultArchive: ArrayBuffer;
let ready = false;
let loading = false;
let documentId = 0;
let editVersion = 0;
let savedVersion = 0;
let lastTitle = '';
let lastRunning = false;
let nativeNew = false;
let nativeNewContext: { upload: boolean; title: string } | undefined;
let changedQueued = false;
let updatingPersistedTitle = false;
let extensions: ExtensionAdapter;
let factoryWorkspace: { Blockly: any; workspace: any } | undefined;
let hardwareUi: ReturnType<typeof nativeHardware>;
let linkUi: ReturnType<typeof createNativeLink>;
let modes: ModeController;
let completeDocument: MindplusDocumentSession | null = null;
let web: WebProjectHost;
let cpp:CppPreviewController|undefined;
let cppLoading=false;
function cppKey(){
  if(web?.enabled)return null;
  if(!ready||loading||nativeNew||!completeDocument||modes?.editorMode!=='upload'||modes.codeMode!=='generated'||!completeDocument.reviewedCppSource&&!['arduinoUno','firebeetleEsp32E'].includes(extensions?.currentDevice()??''))return null;
  return JSON.stringify([documentId,editVersion,completeDocument.activePageId,completeDocument.pageEditRevision,completeDocument.revision,extensions.currentDevice(),hardwareUi?.hardware.profileId??'',cppDefinition.definitionSetSha256]);
}
function requestCppProgram(){
  if(web?.enabled){if(!loading&&!nativeNew&&modes?.codeMode==='generated')web.generate();return true;}
  if(cppLoading||(loading||nativeNew)&&completeDocument)return true;
  return cpp?.request()??false;
}
const preparedArchives = new WeakMap<ArrayBuffer, { session: MindplusDocumentSession | null; projection: ArrayBuffer; web: WebPreparedProject|null }>();
const targetIds = () => vm.runtime.targets.filter((target: any) => target.isStage || target.isOriginal).map((target: any) => target.id as string);
async function saveCompleteDocument(savePage: () => Promise<Blob>): Promise<Blob> {
  const saveResources=async()=>{
    const blob=await savePage();if(!web?.resourceIds.length)return blob;
    const {unzipSync,zipSync}=await import('fflate');
    const files=unzipSync(new Uint8Array(await blob.arrayBuffer()));
    for(const[path,bytes]of await web.resourceFiles())if(web.resourceIds.some(id=>path.startsWith(id+'/')))files[path]=bytes.slice();
    return new Blob([zipSync(files) as Uint8Array<ArrayBuffer>],{type:ARCHIVE_MIME});
  };
  const owner = completeDocument, capturedDocument = documentId;
  if (!owner) return addEditorMetadata(saveResources(), modes.metadata());
  const candidate = await owner.capture(saveResources, modes.metadata(), targetIds());
  const bytes = await candidate.export();
  if (owner !== completeDocument || capturedDocument !== documentId) throw new Error('归档期间工程已替换，请重新保存。');
  candidate.retainNewerEdits(owner.revision, owner);
  completeDocument = candidate;
  updateWebProgram();
  return new Blob([bytes], { type: ARCHIVE_MIME });
}
async function prepareArchive(bytes: ArrayBuffer, request?: WebImportRequest) {
  if(!request&&preparedArchives.has(bytes))return preparedArchives.get(bytes)!;
  let session: MindplusDocumentSession|null, candidate:WebPreparedProject|null=null;
  try {
    if(request){
      if(!isWebImportRequest(request))throw new Error('网页导入请求无效。');
      const analysis=analyzeCompleteImport(request.fileName,bytes),mode=vm.runtime.isRealtimeMode()?'realtime':'upload';
      if(!analysis.requiresWebAbi||request.mode!==mode||selectImportPage(analysis,mode)!==request.pageId)throw new Error('网页原件、页面或当前模式不符。');
      session=await MindplusDocumentSession.create(bytes,request.fileName,request.pageId,async(project,mode,source)=>{
        const files=new Map(source);files.set('project.json',new TextEncoder().encode(JSON.stringify(project)));
        candidate=await web.prepare(files,mode,true);if(!candidate)throw new Error('网页原件缺少精确包绑定。');
        return {project:candidate.project,metadata:readEditorMetadata(packProjectProjection(candidate.files)),files:candidate.files};
      });
    }else session=await MindplusDocumentSession.parse(bytes);
    let projection=session?await session.projection():bytes;
    const ids=readProjectModuleReferences(projection);
    if(!candidate&&Array.isArray(ids)&&ids.some(id=>typeof id==='string'&&/^(dev|ext)-[^/]+@[^/]+$/.test(id)))candidate=await web.archive(projection);
    if(candidate)projection=web.pack(candidate);
    const prepared = { session, projection, web:candidate };
    readEditorMetadata(prepared.projection); preparedArchives.set(bytes, prepared); return prepared;
  }catch(error){await web?.reject(candidate);throw error;}
}
function modeSelectionIssue(realtime: boolean) {
  if (realtime || !hardwareUi) return '';
  try { hardwareUi.hardware.requireSelection(true); return ''; }
  catch (error) { return error instanceof Error ? error.message : String(error); }
}
const toolbox = new ToolboxPresentation();
const guardedListeners = new WeakMap<object, (event: any) => void>();
let executionWarning = '';
let passiveWarning = '';
let localePending = 0;
const completion = new IdeCompletionController(() => ({
  allowed: !documentDisabled() && !localePending && !store?.getState().scratchGui.vmStatus.running && !extensions?.status.recovery,
  documentId, editVersion, targetId: stableCompletionTarget(),
  editorMode: modes?.editorMode ?? 'programming', codeMode: modes?.codeMode ?? 'generated',
  locale: store?.getState().locales?.locale ?? 'zh-CN', boardId: extensions?.currentDevice() || null,
  contextKey: JSON.stringify({ resourceVersion: completionRuntimeManifest.integrationSha256, modules: (extensions?.loaded() ?? []).map(id => ({ id, version: extensions?.moduleCatalog().find(entry => entry.extensionId === id)?.version ?? '' })).sort((a, b) => a.id.localeCompare(b.id)),
    libraries: [...(extensions?.projectArduinoLibraries() ?? [])].sort((a, b) => a.name.localeCompare(b.name) || a.version.localeCompare(b.version)) }),
}), { serialize: () => ({ project: vm.toJSON(), metadata: modes.metadata() }), resolveSymbol: id => {
  const targets = vm?.runtime.targets.filter((target: any) => target.isStage || target.isOriginal) ?? [];
  const index = targets.findIndex((target: any) => Object.hasOwn(target.variables ?? {}, id));
  if (index < 0) return null;
  const target = targets[index], variable = target.variables[id];
  return JSON.stringify({ scope: target.isStage ? 'stage' : `sprite:${index}:${target.getName()}`, kind: variable.type === 'list' ? 'lists' : 'variables', name: variable.name });
} });
function stableCompletionTarget() {
  const target = (vm as any)?.editingTarget;
  if (!target) return '';
  return target.isStage ? 'stage' : `sprite:${vm.runtime.targets.filter((entry: any) => entry.isStage || entry.isOriginal).indexOf(target)}`;
}
const modeViews = modeUi(() => modes, () => hardwareUi, {
  attachMonaco: editor => completion.attachMonaco(editor), detachMonaco: editor => completion.detachMonaco(editor),
});
window.addEventListener('pagehide', event => { if (!event.persisted) { completion.dispose(); cpp?.dispose(); } });
let lastToolbarHidden = false;
function documentDisabled() {
  const gui = store?.getState().scratchGui;
  return !ready || loading || nativeNew || !!extensions?.status.busy || !!modes?.transitioning ||
    !!hardwareUi?.hardware.busy || !!hardwareUi?.session.operation || !!(gui?.mode?.isFullScreen || gui?.mode?.isPlayerOnly) ||
    Object.values(gui?.modals ?? {}).some(Boolean);
}
const projectTools = nativeProjectToolbar({
  editorView: () => {
    const gui = store?.getState().scratchGui;
    const player = !!(gui?.mode?.isFullScreen || gui?.mode?.isPlayerOnly);
    return { player, hidden: player || Object.values(gui?.modals ?? {}).some(Boolean), documentPages: (completeDocument?.summary().pages.length ?? 0) > 1,
      disabled: documentDisabled() };
  },
  action: action => {
    if (!ready) return;
    if (action !== 'projects' && action !== 'leave-account' && action !== 'verify-session' && action !== 'login-account' &&
        (projectTools.state.documentActionsDisabled || loading || nativeNew)) return;
    send('PROJECT_TOOLBAR_ACTION', { action });
  },
  import: chooseImport,
});
let caseRequest: { id: string; resolve: (result: CaseOpenResult) => void } | null = null;
const caseLibrary = new CaseLibraryModel(casesApi, (input: CaseOpenRequest) => new Promise(resolve => {
  if (!ready || caseRequest) { resolve({ outcome: 'failed', message: '编辑器正在处理其他操作，请稍后重试。' }); return; }
  caseRequest = { id: crypto.randomUUID(), resolve };
  send('CASE_OPEN_REQUEST', input, caseRequest.id);
}));
const renderCases = makeCaseLibraryRenderer(caseLibrary, () => !ready || loading || nativeNew ||
  projectTools.state.documentActionsDisabled || !!extensions?.status.busy || !!modes?.transitioning ||
  !!hardwareUi?.hardware.busy || !!hardwareUi?.session.operation);
installSaveShortcut(document, () => projectTools.request('save'), () => projectTools.canRequest('save'));
const paletteSearch = new PaletteSearch(() => JSON.stringify([documentId, (vm as any)?.editingTarget?.id,
  (vm as any)?.getLocale(), modes?.editorMode, extensions?.currentDevice(), extensions?.loaded(), editVersion]), () => !documentDisabled());

function send(type: string, payload?: unknown, requestId?: string, transfer: Transferable[] = []) {
  if (window.parent !== window) window.parent.postMessage(envelope(type, payload, requestId), origin, transfer);
}

function snapshot(): EditorSnapshot {
  const gui = store.getState().scratchGui;
  const document = completeDocument?.summary();
  const active = document?.pages.find(page => page.id === document.activePageId);
  if (active) {
    active.mode = modes.editorMode === 'upload' ? 'cpp' : 'realtime';
    active.editorKind = modes.codeMode === 'manual' ? vm.runtime.targets.some((target: any) => target.blocks.getScripts().length) ? 'mixed' : 'code' : 'blocks';
  }
  return {
    title: gui.projectTitle || defaultTitle(),
    dirty: editVersion !== savedVersion,
    running: gui.vmStatus.running,
    documentId,
    editVersion,
    ...(document ? { document } : {}),
  };
}

function notifyChanged() {
  cpp?.request();
  if (!ready || loading || nativeNew || changedQueued) return;
  changedQueued = true;
  queueMicrotask(() => {
    changedQueued = false;
    if(!loading&&!nativeNew&&web?.enabled&&modes.codeMode==='generated')web.generate();
    updateWebProgram();
    if (!loading && !nativeNew) send('CHANGED', snapshot());
  });
}
function updateWebProgram(){
  if(!ready||loading||nativeNew||!web?.resourceIds.length)return;
  web.captureProgram({documentId,editVersion,pageId:completeDocument?.activePageId??'project',mode:modes.editorMode==='upload'?'upload':'realtime',
    code:modes.selectedSource,project:vm.toJSON(),raw:completeDocument?.rawSourceFiles()??new Map(),metadata:{editor:modes.metadata(),document:completeDocument?.inspect()??null,documentRevision:completeDocument?.revision??null,
      variableTypes:completeDocument?.compilationView(JSON.parse(vm.toJSON()),targetIds()).variableTypes??[]}});
}

function setGuiDirty(changed: boolean) {
  if (store.getState().scratchGui.projectChanged !== changed) {
    store.dispatch({ type: 'scratch-gui/project-changed/SET_PROJECT_CHANGED', changed });
  }
}

function setGuiTitle(title: string) {
  store.dispatch({ type: 'projectTitle/SET_PROJECT_TITLE', title });
}

function watchStore() {
  const gui = store.getState().scratchGui;
  modes?.nativeUpdated();
  const toolbarHidden = !!(gui.mode?.isFullScreen || gui.mode?.isPlayerOnly) || Object.values(gui.modals ?? {}).some(Boolean);
  if (toolbarHidden && !lastToolbarHidden && projectTools.state.drawer) {
    // Close the active parent drawer through its existing toggle intent before a native overlay takes priority.
    send('PROJECT_TOOLBAR_ACTION', { action: projectTools.state.drawer });
  }
  lastToolbarHidden = toolbarHidden;
  projectTools.refresh();
  paletteSearch.syncContext();
  completion.sync();
  hardwareUi?.hardware.changed();
  const titleChanged = gui.projectTitle !== lastTitle;
  const runningChanged = gui.vmStatus.running !== lastRunning;
  lastTitle = gui.projectTitle;
  lastRunning = gui.vmStatus.running;
  if (!ready || loading) return;
  if (gui.projectState.loadingState === 'FETCHING_NEW_DEFAULT' && !nativeNew) {
    nativeNewContext = { upload: modes.editorMode === 'upload', title: gui.projectTitle };
    nativeNew = true;
  }
  if (nativeNew) return;
  if (titleChanged && !updatingPersistedTitle) {
    editVersion++;
    setGuiDirty(true);
  }
  if (titleChanged || runningChanged) notifyChanged();
}

function bindVm(value: OpenBlockVm) {
  // Native locale providers remount the GUI while retaining its VM. Keep one adapter/session
  // and subscription set; the remounted GUI owns its new workspace and rendering callbacks.
  if (vm === value && extensions) return;
  vm = value;
  web=new WebProjectHost({vm,getBlockly:()=>factoryWorkspace?.Blockly,getWorkspace:()=>factoryWorkspace?.workspace,locale:()=>store?.getState().locales?.locale??'zh-cn',
    changed:()=>{if(ready&&!loading&&!nativeNew){completeDocument?.changed();editVersion++;setGuiDirty(true);notifyChanged();}},
    commitCode:code=>{if(modes?.codeMode==='generated'&&modes.selectedSource!==code)store.dispatch({type:'scratch-gui/code/UPDATE_CODE',value:code});},
    linkAvailable:()=>hardwareUi?.hardware.snapshot().localService.status==='online'});
  extensions = installExtensionAdapter(vm, installDeviceMetadata(window), {
    getStore: () => store,
    getBlockly: () => factoryWorkspace?.Blockly,
    web,
    prepareArchive,
    modeChangeIssue: modeSelectionIssue,
    isProjectLoading: () => loading || nativeNew || !ready,
    isHardwareBusy: () => !!(hardwareUi?.hardware.busy || hardwareUi?.session.operation),
    operationBlockedReason: () => modes?.transitioning ? '模式正在切换，请稍候。' : localePending ? '语言正在更新，请稍候。' : '',
    clearBlockedReason: () => hardwareUi?.session.portId || hardwareUi?.session.sessionId || modes?.protocolActive ? '请先在连接弹窗断开串口，再移除主控。' : '',
    presentation: toolbox,
      c3Ready:()=>!!cpp&&!!(window as any).CFZNOpenBlock?.requestCppProgram,
      c3DocumentActive:()=>cppLoading||!!completeDocument,
    archiveSave: saveCompleteDocument,
    withoutControllerArchive: async archive => {
      const session = await MindplusDocumentSession.parse(archive);
      if (!session) return archiveWithoutController(archive);
      return (await session.replaceProjection(archiveWithoutController(await session.projection()))).export();
    },
    onChanged: () => {
      if (!ready || loading || nativeNew) return;
      completeDocument?.changed();
      editVersion++;
      setGuiDirty(true);
      notifyChanged();
    },
  });
  modes = new ModeController(vm, () => store, () => !ready || loading || nativeNew ? '项目正在加载，请稍候。' :
    hardwareUi?.hardware.busy ? '硬件作业进行中，请等待完成或取消并等待工具退出。' :
    hardwareUi?.session.operation ? '串口操作进行中，请稍候。' :
    extensions.status.busy ? `正在${extensions.status.label}，请稍候。` : '', () => {
      if (!ready || loading || nativeNew || extensions.suppressChanges) return;
      completeDocument?.changed(); editVersion++; setGuiDirty(true); notifyChanged();
    }, mode => modeSelectionIssue(mode === 'programming'));
  const rawLoad = vm.loadProject.bind(vm);
  const loadArchive = async (bytes: any) => {
    const input = bytes instanceof ArrayBuffer ? bytes : ArrayBuffer.isView(bytes) ? bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer : null;
    const zipped = input && new Uint8Array(input)[0] === 0x50 && new Uint8Array(input)[1] === 0x4b;
    const prepared = zipped ? preparedArchives.get(input!) ?? await prepareArchive(input!) : null;
    if (input) preparedArchives.delete(input);
    const projection = prepared?.projection ?? bytes;
    const metadata = prepared ? readEditorMetadata(prepared.projection) : defaultEditorMetadata();
    toolbox.reset(extensions.preservingNewProject);
    const previousCpp=!!completeDocument;cppLoading=!!prepared?.session;
    try{await web.beforeDeserialize(prepared?.web??null);toolbox.setWebCategories([...web.categoryIds,...web.resourceIds]);await rawLoad(projection);await web.committed();await modes.restore(metadata);
      completeDocument = prepared?.session ?? null; completeDocument?.bindTargets(targetIds());
    }finally{cppLoading=false;}
    if(previousCpp&&!completeDocument)vm.emitWorkspaceUpdate();
  };
  vm.loadProject = async bytes => {
    // Consume the native new-project intent before awaiting anything. Startup and
    // ordinary loads have no intent; their archive and metadata remain authoritative.
    const creating = nativeNewContext;
    nativeNewContext = undefined;
    const load = async () => {
      let backup: ArrayBuffer | undefined;
      try {
        if (creating) {
          backup = await (await vm.saveProjectSb3()).arrayBuffer();
          if (creating.upload) bytes = newProjectArchive(defaultArchive, true);
        }
        // Native startup also accepts its embedded JSON object; user archives are ZIP ArrayBuffers.
        if (creating || extensions.creatingNewProject) store.dispatch({ type: 'scratch-gui/code/UPDATE_CODE', value: '' });
        await loadArchive(bytes);
      } catch (error) {
        if (creating) {
          // A rollback is not a second new document or a successful native callback.
          const wasLoading = loading;
          loading = true;
          nativeNew = false;
          try {
            if (backup) {
              await loadArchive(backup);
            }
            setGuiTitle(creating.title);
            setGuiDirty(editVersion !== savedVersion);
          } catch (rollback) {
            const message = `新建项目失败：${String(error)}；恢复原项目失败：${String(rollback)}。`;
            if (backup) extensions.preserveRecovery(backup, message);
            throw new Error(message);
          } finally { loading = wasLoading; }
        }
        throw error;
      }
    };
    return creating ? extensions.withNewProjectDevice(load) : load();
  };
  // The build service expects bundled module IDs. Private modules already contribute their generated Arduino source.
  hardwareUi = nativeHardware(linkUi.link, vm, () => ({ deviceId: extensions.currentDevice(), moduleIds: buildModuleIds(extensions.loaded().filter(id => !CUSTOM_MODULE_ID.test(id)&&!web.has(id))),
    libraries: extensions.projectArduinoLibraries(),
    realtime: modes.protocolActive, programming: modes.editorMode === 'programming',
    code: modes.selectedSource, generationError:web.resourceIds.length?web.hardwareError:cpp?.enabled?cpp.error:'',
    ...(web.resourceIds.length?{webSource:{resourceId:web.board?.id??''},...(web.program?{webProgram:web.program}:{})}:{}),
    ...(cpp?.enabled&&!cpp.error?{cppProgram:{...cpp.artifact(),modules:[...cpp.state.graph!.ir.packages]}}:{}),
    documentId, editVersion }), () => store, () => modes.transitioning || extensions.status.busy || extensions.preservingNewProject,
    () => !ready || loading || nativeNew ? '项目正在加载，请稍候。' : modes.transitioning ? '模式正在切换，请稍候。' : extensions.status.busy ? `正在${extensions.status.label}，请稍候。` : '');
  cpp=new CppPreviewController(cppKey,()=>{
    if(!completeDocument)throw new Error('当前项目不是完整 C++ 工程。');
    const project=JSON.parse(vm.toJSON()),view=completeDocument.compilationView(project,targetIds());
    return{source:{documentId,editVersion,pageId:completeDocument.activePageId,pageEditRevision:completeDocument.pageEditRevision,adapterId:cppDefinition.adapterId,definitionSetSha256:cppDefinition.definitionSetSha256},
      project,variableTypes:view.variableTypes,packages:view.sourcePackages,sourcePackageIds:view.page.packageIds,profileId:hardwareUi.hardware.profileId};
  },code=>store.dispatch({type:'scratch-gui/code/UPDATE_CODE',value:code}),()=>modes.publish());
  modes.cpp=cpp;
  modes.cppTypes=cppTypeEditor(vm,()=>({session:completeDocument,documentId,pageId:completeDocument?.activePageId??'project',Blockly:factoryWorkspace?.Blockly,workspace:factoryWorkspace?.workspace}),()=>{editVersion++;setGuiDirty(true);notifyChanged();});
  modes.locateCpp=diagnostic=>{
    const location=(cpp?.state.graph?.locations??cpp?.state.locations)?.[diagnostic.nodeId??''];if(!location)return;
    const target=vm.runtime.targets.filter((target:any)=>target.isStage||target.isOriginal)[location.targetIndex];
    if(!target)return;vm.setEditingTarget(target.id);
    requestAnimationFrame(()=>{const workspace=factoryWorkspace?.workspace,block=workspace?.getBlockById(location.blockId);if(block){block.select();workspace.centerOnBlock?.(block.id);}});
  };
  modeViews.refresh();
  vm.on('PROGRAM_MODE_UPDATE', () => { modes.nativeUpdated(); });
  modes.subscribe(() => { projectTools.refresh(); paletteSearch.syncContext(); completion.sync(); cpp?.request();updateWebProgram(); });
  web.subscribe(()=>{modes.publish();hardwareUi.hardware.sourceChanged();});
  extensions.subscribe(() => modes.nativeUpdated());
  hardwareUi.hardware.subscribe(() => { projectTools.refresh(); modes.publish(); });
  hardwareUi.hardware.subscribe(caseLibrary.changed);
  extensions.subscribe(projectTools.refresh);
  extensions.subscribe(() => completion.sync());
  hardwareUi.hardware.subscribe(() => completion.sync());
  vm.on('PROJECT_CHANGED', () => {
    if (!ready || loading || nativeNew || extensions?.suppressChanges) return;
    if (vm.runtime.isRealtimeMode() && store.getState().scratchGui.vmStatus.running && stageViolation()) canRunStage();
    completeDocument?.changed(); editVersion++;
    setGuiDirty(true);
    notifyChanged();
  });
}

function stageViolation(clickedId?: string): string | null {
  if (!vm.runtime.isRealtimeMode()) return '请切换到编程模式运行舞台；硬件程序请在上传模式生成并烧录。';
  const graphs = executionGraphs(vm), id = extensions.currentDevice() ?? '';
  const unsupported = toolbox.unsupportedOpcodes(id);
  if(web.enabled)for(const instance of web.resourceIds)for(const opcode of web.moduleEntry(instance)?.opcodes??[])unsupported.add(opcode);
  if (uploadOnlyBoards.has(id)) for (const graph of graphs) for (const block of Object.values(graph.blocks)) if (block.opcode.startsWith('arduino_')) unsupported.add(block.opcode);
  const editingIndex = vm.runtime.targets.indexOf((vm as any).editingTarget);
  if (clickedId) {
    let block: any = (vm as any).editingTarget?.blocks.getBlock(clickedId);
    while (block?.parent) block = (vm as any).editingTarget.blocks.getBlock(block.parent);
    if (block?.opcode === 'event_whenarduinobegin') return 'Arduino 启动脚本仅用于上传模式，请切换模式后生成并烧录。';
  }
  const opcode = unsafeStageOpcode(graphs, unsupported, clickedId ? { graph: editingIndex, id: clickedId } : undefined);
  return opcode ? `积木 ${opcode} 仅上传模式可用。请切换上传模式，或将硬件程序放在独立的 Arduino 启动脚本中，再运行纯舞台程序。` : null;
}
function canRunStage(clickedId?: string) {
  if (!vm || !extensions) return true;
  const reason = stageViolation(clickedId);
  if (!reason) { if (executionWarning && modes.error === executionWarning) { modes.error = ''; modes.publish(); } executionWarning = ''; passiveWarning = ''; return true; }
  passiveWarning = reason;
  vm.stopAll(); executionWarning = reason; modes.error = reason; modes.publish();
  return false;
}
function allowStageInput() {
  if (!vm || !extensions || !vm.runtime.isRealtimeMode()) return false;
  const reason = stageViolation();
  if (!reason) { passiveWarning = ''; return true; }
  if (passiveWarning !== reason) canRunStage();
  return false;
}

function nextFrame() {
  return new Promise<void>((resolve) => setTimeout(resolve, 0));
}

function bootFailure(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  if ((window as any).CFZNEditorStartup) { (window as any).CFZNEditorStartup.fail(`CCraft 启动失败：${message}`); return; }
  bootMessage.textContent = `CCraft 启动失败：${message}`;
  send('BOOT_ERROR', { message: `CCraft 启动失败：${message}` });
}

async function projectLoaded() {
  // The GUI callback occurs during a React 16 commit; allow its own title/dirty updates to settle.
  await nextFrame();
  if (loading) return;
  if (!ready) {
    try {
      defaultArchive = await (await vm.saveProjectSb3()).arrayBuffer();
      lastTitle = store.getState().scratchGui.projectTitle;
      setGuiDirty(false);
      ready = true;
      projectTools.refresh();
      modes.publish();
      (window as any).CFZNEditorStartup?.ready();
      bootMessage.hidden = true;
      send('READY', snapshot());
    } catch (error) {
      bootFailure(error);
    }
  } else if (nativeNew) {
    documentId++;
    editVersion++;
    savedVersion = editVersion;
    setGuiDirty(false);
    nativeNew = false;
    send('REPLACED', snapshot());
  }
}

const importInput = document.createElement('input');
importInput.type = 'file';
importInput.accept = importFileAccept;
importInput.hidden = true;
importInput.dataset.testid = 'project-file-input';
document.body.append(importInput);
importInput.addEventListener('change', async () => {
    const file = importInput.files?.[0];
    importInput.value = '';
    if (!file) return;
    if (file.size > projectMaxBytes) {
      send('IMPORT_ERROR', { message: projectTooLarge });
      return;
    }
    try {
      const bytes = await file.arrayBuffer();
      send('IMPORT_REQUEST', { bytes, name: file.name }, undefined, [bytes]);
    } catch (error) {
      send('IMPORT_ERROR', { message: String(error) });
    }
});
function chooseImport() {
  if (!ready || loading || nativeNew || projectTools.state.documentActionsDisabled || extensions?.status.busy || hardwareUi?.hardware.busy || hardwareUi?.session.operation) return;
  importInput.click();
}

async function loadProject(bytes: ArrayBuffer, title: string, dirty = false, creating = false, switching = false, webImport?:WebImportRequest): Promise<EditorSnapshot> {
  if (creating) return extensions.withNewProjectDevice(() => loadProject(bytes, title, dirty));
  hardwareUi.hardware.assertDocumentIdle();
  extensions.assertIdle();
  const beforeDocument = documentId, beforeVersion = editVersion;
  const prepared=await prepareArchive(bytes,webImport); // Full candidate and active projection validated before VM stop/clear.
  if (beforeDocument !== documentId || beforeVersion !== editVersion) { preparedArchives.delete(bytes);await web.reject(prepared.web); throw new Error('读取准备期间项目已变化，请重试。'); }
  if (loading || nativeNew || store.getState().scratchGui.projectState.loadingState !== 'SHOWING_WITHOUT_ID') {
    preparedArchives.delete(bytes);await web.reject(prepared.web);
    throw new Error('编辑器正在加载项目，请稍后重试。');
  }
  loading = true;
  let backup: ArrayBuffer | undefined;
  let started = false;
  let replacing = false;
  let applied = false;
  try {
    await extensions.prepareCustomProject(readProjectModuleReferences(bytes));
    if (beforeDocument !== documentId || beforeVersion !== editVersion) throw new Error('读取准备期间项目已变化，请重试。');
    if(webImport&&(vm.runtime.isRealtimeMode()?'realtime':'upload')!==webImport.mode)throw new Error('导入期间编程模式已变化，请重新导入。');
    backup = await (await vm.saveProjectSb3()).arrayBuffer();
    if (beforeDocument !== documentId || beforeVersion !== editVersion) throw new Error('备份期间项目已变化，请重试。');
    if(webImport&&(vm.runtime.isRealtimeMode()?'realtime':'upload')!==webImport.mode)throw new Error('导入期间编程模式已变化，请重新导入。');
    started = true;
    store.dispatch({ type: `${projectAction}START_LOADING_VM_FILE_UPLOAD` });
    store.dispatch({ type: `${modalAction}OPEN_MODAL`, modal: 'loadingProject' });
    vm.stopAll();
    // Deserialization may have cleared the active VM before reporting a broken file.
    replacing = true;
    await vm.loadProject(bytes);
    setGuiTitle(title);
    if (!switching) documentId++;
    editVersion++;
    if (!switching) savedVersion = dirty ? editVersion - 1 : editVersion;
    applied = true;
  } catch (error) {
    const message = typeof error === 'object' && error && 'message' in error ? error.message : error;
    if (replacing && backup) {
      try { await vm.loadProject(backup); }
      catch (rollback) {
        const recoveryMessage = `读取项目失败：${String(message)}；恢复原项目失败：${String(rollback)}。请从扩展库下载恢复备份后重新打开编辑器。`;
        extensions.preserveRecovery(backup, recoveryMessage);
        throw new Error(recoveryMessage);
      }
    }
    throw new Error(`无法读取 CCraft 项目：${String(message)}`);
  } finally {
    try { if(!replacing){preparedArchives.delete(bytes);await web?.reject(prepared.web);} } finally {
    if (started) {
      store.dispatch({ type: `${projectAction}${applied ? 'DONE_LOADING_VM_WITHOUT_ID' : 'RETURN_TO_SHOWING'}` });
      store.dispatch({ type: `${modalAction}CLOSE_MODAL`, modal: 'loadingProject' });
    }
    await nextFrame();
    setGuiDirty(editVersion !== savedVersion);
    loading = false;
    modes.publish();
    notifyChanged();
    }
  }
  return snapshot();
}

async function handle(type: string, payload: unknown): Promise<unknown> {
  if (type === 'GET_STATE') return snapshot();
  const hw = hardwareUi.hardware;
  if (type === 'GET_HARDWARE_STATE') return hw.snapshot();
  if (type === 'OPEN_HARDWARE_CONNECT') { await hardwareUi.openConnect(); return hw.snapshot(); }
  if (type === 'DISCONNECT_HARDWARE') return hardwareUi.disconnect();
  if (type === 'HARDWARE_CANCEL') return hw.cancel();
  if (type === 'HARDWARE_COMPILE' || type === 'HARDWARE_UPLOAD') {
    const selection = payload as any;
    if (selection && (typeof selection !== 'object' || (selection.profileId !== undefined && typeof selection.profileId !== 'string') || (selection.portId !== undefined && typeof selection.portId !== 'string'))) throw new Error('硬件目标无效。');
    if (selection && (selection.profileId !== undefined || selection.portId !== undefined)) hw.configure(selection.profileId ?? hw.profileId, selection.portId);
    await hardwareUi.start(type === 'HARDWARE_UPLOAD'); return hw.snapshot();
  }
  if (loading || nativeNew) throw new Error('编辑器正在加载项目，请稍后重试。');
  switch (type) {
    case 'SWITCH_DOCUMENT_PAGE': {
      const request = payload as { documentId: number; editVersion: number; pageId: PageId };
      if (!request || Object.keys(request).some(key => !['documentId', 'editVersion', 'pageId'].includes(key)) ||
        request.documentId !== documentId || request.editVersion !== editVersion || !['page0', 'page1', 'page2', 'project'].includes(request.pageId)) throw new Error('工程已变化，请重新选择当前页面。');
      if (!completeDocument) throw new Error('当前项目没有完整工程页面。');
      if (completeDocument.activePageId === request.pageId) return snapshot();
      hardwareUi.hardware.assertDocumentIdle(); extensions.assertIdle();
      await vm.saveProjectSb3(); // Lazy snapshot retains the current page before preparing another one.
      if (request.documentId !== documentId || request.editVersion !== editVersion) throw new Error('页面准备期间工程已变化，请重试。');
      const candidate = await completeDocument!.preparePage(request.pageId), bytes = await candidate.export();
      if (request.documentId !== documentId || request.editVersion !== editVersion) throw new Error('页面准备期间工程已变化，请重试。');
      return loadProject(bytes, snapshot().title, true, false, true);
    }
    case 'NEW_PROJECT': return loadProject(newProjectArchive(defaultArchive, modes.editorMode === 'upload'), defaultTitle(), false, true);
    case 'LOAD_PROJECT': {
      const { bytes, title, dirty, import: request } = payload as { bytes: ArrayBuffer; title: string; dirty?: boolean; import?:WebImportRequest };
      if (!(bytes instanceof ArrayBuffer) || typeof title !== 'string') throw new Error('项目数据格式无效。');
      if(request!==undefined&&!isWebImportRequest(request))throw new Error('网页导入请求无效。');
      return loadProject(bytes, title, dirty, false, false, request);
    }
    case 'EXPORT_PROJECT': {
      if (documentDisabled()) throw new Error('编辑器正在处理其他操作，请完成后再保存。');
      extensions.assertIdle();
      const { title, editVersion: captured, documentId: capturedDocument } = snapshot();
      const archive: ProjectArchive = {
        title,
        editVersion: captured,
        documentId: capturedDocument,
        fileName: archiveName(title),
        mimeType: ARCHIVE_MIME,
        bytes: await (await vm.saveProjectSb3()).arrayBuffer(),
      };
      if (documentId !== capturedDocument || editVersion !== captured) throw new Error('归档期间项目已变化，请重新保存当前版本。');
      return archive;
    }
    case 'MARK_SAVED': {
      const { documentId: savedDocument, editVersion: captured } = payload as Pick<EditorSnapshot, 'documentId' | 'editVersion'>;
      if (savedDocument === documentId && Number.isSafeInteger(captured) && captured <= editVersion && captured >= savedVersion) {
        savedVersion = captured;
        setGuiDirty(editVersion !== savedVersion);
        notifyChanged();
      }
      return snapshot();
    }
    case 'SET_TITLE': {
      const { title, persisted } = payload as { title: string; persisted?: boolean };
      if (typeof title !== 'string') throw new Error('项目名称无效。');
      updatingPersistedTitle = persisted === true;
      try { setGuiTitle(title); } finally { updatingPersistedTitle = false; }
      return snapshot();
    }
    case 'GET_PROJECT_JSON': return { json: vm.toJSON() };
    case 'RUN': if (!canRunStage()) throw new Error(executionWarning); vm.greenFlag(); return snapshot();
    case 'STOP': vm.stopAll(); return snapshot();
    default: throw new Error(`未知编辑器操作：${type}`);
  }
}

window.addEventListener('message', (event) => {
  if (event.origin !== origin || event.source !== window.parent || !isEnvelope(event.data)) return;
  const { type, payload, requestId } = event.data;
  if (type === 'PROJECT_TOOLBAR_STATE') {
    if (isProjectToolbarState(payload)) { projectTools.update(payload); paletteSearch.syncContext(); caseLibrary.changed(); }
    return;
  }
  if (type === 'HELLO') {
    if (ready) send('READY', snapshot());
    return;
  }
  if (!ready || typeof requestId !== 'string') return;
  if (type === 'CASE_OPEN_RESULT') {
    if (caseRequest?.id === requestId && isCaseOpenResult(payload)) {
      const pending = caseRequest; caseRequest = null; pending.resolve(payload);
    }
    return;
  }
  void handle(type, payload).then((result) => {
    const transfer = type === 'EXPORT_PROJECT' ? [(result as ProjectArchive).bytes] : [];
    send('RESPONSE', { ok: true, result }, requestId, transfer);
  }, (error: unknown) => {
    send('RESPONSE', { ok: false, error: { code: 'EDITOR_ERROR', message: error instanceof Error ? error.message : String(error) } }, requestId);
  });
});

try {
  const { GUI, React, ReactDOM } = upstream;
  if (!GUI || !React || !ReactDOM) throw new Error('官方编辑器资源未加载。');
  installDeviceMetadata(window);
  linkUi = createNativeLink();
  (window as any).CFZNOpenBlock = { renderLibrary: makeLibraryRenderer(() => extensions, () => hardwareUi?.hardware), renderCases, renderProjectTools: projectTools.render,
    cppBlockDefinitions,requestCppProgram,
    renderAccountTools: projectTools.renderAccount,
    brandMessages,
    shouldShowNativeAlert,
    brandMessage: (id: string) => brandMessages(undefined, store?.getState().locales?.locale ?? navigator.language)[id],
    initialProjectTitle: (requested?: string) => ready ? store.getState().scratchGui.projectTitle : requested,
    captureController: (info: any, locale: string, deviceId?: string) => toolbox.capture(info, locale, deviceId),
    composeToolbox: (native: (...args: any[]) => string, args: any[], locale: string) => toolbox.compose(native, [...args, extensions?.loaded() ?? []], locale),
    deferWorkspaceUpdate: () => extensions?.deferWorkspaceUpdate ?? false,
    canChangeLocale: () => !extensions?.status.busy && !loading && !nativeNew && !modes?.transitioning,
    beginLocaleUpdate: () => { localePending++; completion.sync(); return () => { localePending--; extensions?.refreshViews(); completion.sync(); }; },
    fallbackCategory: (workspace: any, selected: string, xml: string) => {
      selected = paletteSearch.fallback(selected);
      if (selected === SEARCH_CATEGORY) return selected;
      const ids = Array.from(new DOMParser().parseFromString(xml, 'application/xml').getElementsByTagName('category')).map(node => node.getAttribute('id'));
      if (ids.includes(selected)) return selected;
      const fallback = ids[0]; if (fallback) workspace.toolbox_.setSelectedCategoryById(fallback); return fallback;
    },
    attachPaletteSearch: (B: any, workspace: any, xml: string, refresh: () => void) => {
      factoryWorkspace = { Blockly: B, workspace };
      paletteSearch.attach(B, workspace, xml, refresh);
      completion.attachBlockly(B, workspace, xml);
      if (ready) extensions?.refreshViews();
    },
    detachPaletteSearch: (workspace: any) => {
      completion.detachBlockly(workspace);
      if (factoryWorkspace?.workspace === workspace) factoryWorkspace = undefined;
      paletteSearch.detach(workspace);
    },
    paletteToolbox: (workspace: any, xml: string) => { completion.setToolbox(workspace, xml); return paletteSearch.decorate(workspace, xml); },
    paletteDidUpdate: (workspace: any) => paletteSearch.afterUpdate(workspace),
    renderPaletteSearch: (R: any) => paletteSearch.render(R),
    canRunStage,
    allowStageInput,
    blockListener: (value: any) => {
      if (!guardedListeners.has(value)) guardedListeners.set(value, event => {
        if(event.type===CPP_TYPE_EVENT)return;
        if ((event.type === 'ui' && event.element === 'stackclick' || event.type === 'stackclick') && !canRunStage(event.blockId)) return;
        value.blockListener(event);
      });
      return guardedListeners.get(value);
    },
    renderModeControls: (R: any) => modeViews.renderControls(R),
    renderLinkControls: linkUi.renderControls,
    allowFirmwareUpload: linkUi.allowFirmwareUpload,
    renderUploadWorkspace: (R: any, CodeEditor: any, props: any) => modeViews.renderWorkspace(R, CodeEditor, props),
    supportsHardware: (id: string) => (controllerIds as readonly string[]).includes(id),
    openHardware: () => hardwareUi.nativeUpload(),
    renderHardwareTools: (R: any) => hardwareUi?.renderTools(R),
    renderConnection: (R: any, Modal: any, props: any) => hardwareUi.renderConnection(R, Modal, props),
    renderHardwareProgress: (R: any, Modal: any, props: any) => hardwareUi.renderProgress(R, Modal, props),
  };
  const mount = document.getElementById('editor')!;
  GUI.setAppElement(mount);
  const App = GUI.AppStateHOC(GUI.default);
  store = ReactDOM.render(React.createElement(App, {
    projectId: '0',
    projectHost: `${origin}/openblock-vendor/projects`,
    assetHost: 'https://openblockcc.github.io/openblock-assets',
    canSave: false,
    canCreateNew: false,
    canEditTitle: true,
    isTelemetryEnabled: false,
    showTelemetryModal: false,
    onVmInit: bindVm,
    onProjectLoaded: projectLoaded,
    onStartSelectingFileUpload: chooseImport,
  }), mount).store;
  store.subscribe(watchStore);
  projectTools.refresh();
} catch (error) {
  bootFailure(error);
}
