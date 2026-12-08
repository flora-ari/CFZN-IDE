import type { Candidate, CompletionRequest, CompletionResponse, ContextBase } from '../../../contracts/completion.ts';
import { canonicalJson, contextHash, CompletionClient } from '../../../packages/sdk/src/index.ts';
import { FrameTransport } from './frame-transport.ts';
import { BlocksPort } from './blocks.ts';
import type { BlockCapture } from './blocks.ts';
import { BlocksPreview } from './blocks-preview.ts';
import { TextPort } from './text.ts';
import type { TextCapture } from './text.ts';
import { MonacoPreview } from './monaco-preview.ts';
import { codeHash } from './semantic.ts';
import { CompletionScheduler } from './scheduler.ts';
import { installCompletionKeys, nativePopupOpen } from './keyboard.ts';
import { FimController } from './fim-controller.ts';
import { ProjectCodeBinding } from './project-code-binding.ts';
export interface NativeView extends ContextBase { allowed: boolean; documentId: number; editVersion: number; targetId: string; contextKey: string }
export interface ProjectCodePort { serialize(): { project: string | Record<string, any>; metadata: unknown }; resolveSymbol?(id: string): string | null }
export interface CompletionView { enabled: boolean; loading: boolean; accepting: boolean; message: string; response?: CompletionResponse }
interface Captured { request: CompletionRequest; fingerprint: string; semanticKey: string; blocks?: BlockCapture; text?: TextCapture }
export class IdeCompletionController {
  private read: () => NativeView; private project: ProjectCodePort;
  private transport: FrameTransport; private client: CompletionClient; private scheduler: CompletionScheduler;
  private blocks?: BlocksPort; private text?: TextPort; private blockPreview?: BlocksPreview; private textPreview?: MonacoPreview;
  private epoch = 0; private viewSeq = 0; private signature = ''; private dismissed = '';
  private state: CompletionView = { enabled: false, loading: false, accepting: false, message: '' };
  private capture?: Captured; private pendingId = ''; private disposed = false;
  private codeMemo?: { key: string; hash: Promise<string> };
  private pendingPolls = new Map<string, number>();
  private listeners = new Set<() => void>();
  private keys: ReturnType<typeof installCompletionKeys>;
  private fim: FimController;
  private codeSync?: ProjectCodeBinding;
  private toolbox = '';
  constructor(read: () => NativeView, project: ProjectCodePort) {
    this.read = read; this.project = project;
    this.transport = new FrameTransport(() => this.activity()); this.client = new CompletionClient(this.transport);
    this.fim = new FimController(read, this.transport);
    this.fim.setContextPreparation(() => this.codeSync?.flushText());
    this.scheduler = new CompletionScheduler(() => { void this.request(); });
    this.keys = installCompletionKeys(document, {
      owns: target => this.owns(target), pointerTarget: target => this.manual() ? !!this.text?.pointerTarget(target) : !!this.blocks?.pointerTarget(target),
      editorInput: target => this.manual() ? !!this.text?.editorInput(target) : !!this.blocks?.owns(target), ready: () => this.acceptanceReady(), prepareAccept: handoff => this.prepareAccept(handoff),
      accept: () => { void this.accept(); }, dismiss: () => this.dismiss(), activity: () => this.activity(),
    });
    document.addEventListener('focusin', this.activity); document.addEventListener('focusout', this.activity); document.addEventListener('pointerup', this.afterPointer, true);
    document.addEventListener('visibilitychange', this.visibility); window.addEventListener('focus', this.activity); window.addEventListener('pageshow', this.resume); window.addEventListener('pagehide', this.hide);
  }
  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => { this.listeners.delete(listener); }; };
  view = () => this.state;
  private publish() { for (const listener of this.listeners) listener(); }
  private manual() { const n = this.read(); return n.editorMode === 'upload' && n.codeMode === 'manual'; }
  private owns(target: EventTarget | null) { return this.manual() ? !!this.text?.owns(target) : !!this.blocks?.owns(target); }
  private eligible() {
    const gate = this.transport.gate, native = this.read();
    const source = this.manual() ? (gate.textEngine === undefined || gate.textEngine === 'legacy-v2') && this.text?.writable() && this.text.atLineEnd() && this.text.hovered() : this.blocks?.hovered() && !!this.blocks.anchor();
    return !this.disposed && gate.enabled && native.allowed && !!source && !document.hidden && !this.keys?.composing() && !nativePopupOpen(document) && native.documentId === gate.documentId && native.editVersion === gate.editVersion;
  }
  private fingerprint(full = false) {
    const native = this.read();
    // Read-only generated Monaco can update its UI version independently of the
    // block document. Only the active editor port owns the suggestion anchor.
    const source = native.editorMode === 'upload' && native.codeMode === 'manual'
      ? { kind: 'text', fingerprint: this.text?.fingerprint() ?? '' }
      : { kind: 'blocks', fingerprint: this.blocks?.fingerprint(full) ?? '' };
    return canonicalJson({ ...native, gate: this.transport.gate, source });
  }
  private clear(event: 'hide' | 'invalidate') {
    const id = this.capture?.request.requestId || this.pendingId;
    if (id) this.transport.presentation(id, event);
    this.epoch++; this.client.cancel(); this.capture = undefined; this.pendingId = '';
    this.blockPreview?.hide(); this.textPreview?.hide();
    this.state = { enabled: this.eligible(), loading: false, accepting: false, message: '' }; this.publish();
  }
  activity = () => {
    if (this.disposed) return;
    this.fim?.sync();
    this.codeSync?.sync();
    const signature = this.fingerprint(), eligible = this.eligible();
    if (signature === this.signature && eligible === this.state.enabled) return;
    if (eligible && !this.state.enabled) this.scheduler.reset();
    this.signature = signature; this.clear('invalidate'); this.scheduler.schedule(signature, eligible);
  };
  sync() { this.activity(); }
  private afterPointer = () => { setTimeout(this.activity, 0); };
  private visibility = () => { if (document.hidden) this.hide(); else this.activity(); };
  private resume = () => { this.signature = ''; this.scheduler.reset(); this.activity(); };
  private hide = () => { if (this.disposed) return; this.clear('hide'); this.scheduler.cancel(); this.signature = ''; };
  dismiss = () => { if (this.capture) this.dismissed = this.capture.semanticKey; this.hide(); this.scheduler.dismiss(this.signature); };
  attachBlockly(B: any, workspace: any, xml: string) {
    this.toolbox = xml;
    if (this.blocks && this.blocks.workspace === workspace && this.blocks.B === B) { this.blocks.setToolbox(xml); this.activity(); return; }
    this.clear('hide'); this.fim.setCodeSync(undefined); this.codeSync?.dispose(); this.blockPreview?.dispose(); this.blocks?.dispose();
    this.blocks = new BlocksPort(B, workspace, xml, () => this.activity(), id => this.project.resolveSymbol?.(id) ?? null); this.blockPreview = new BlocksPreview(this.blocks); this.signature = '';
    this.codeSync = new ProjectCodeBinding({ B, workspace, toolbox: () => this.toolbox,
      context: () => {
        const n = this.read();
        return { binding: canonicalJson([n.documentId, n.targetId, n.editorMode, n.codeMode, n.boardId, n.contextKey, this.transport.gate.project]),
          enabled: n.allowed && n.editorMode === 'upload' && n.codeMode === 'manual', revision: n.editVersion };
      },
      writeText: action => this.fim.externalEdit(action), changed: () => this.activity(),
    });
    if (this.text) this.codeSync.attachMonaco(this.text.editor);
    this.fim.setCodeSync(this.codeSync);
    this.activity();
  }
  detachBlockly(workspace: any) { if (this.blocks?.workspace !== workspace) return; this.clear('hide'); this.fim.setCodeSync(undefined); this.codeSync?.dispose(); this.codeSync = undefined; this.blockPreview?.dispose(); this.blocks?.dispose(); this.blocks = undefined; this.blockPreview = undefined; this.signature = ''; }
  setToolbox(workspace: any, xml: string) { if (this.blocks?.workspace === workspace) { this.toolbox = xml; this.blocks!.setToolbox(xml); } }
  attachMonaco(editor: any) { this.fim.attach(editor); this.codeSync?.attachMonaco(editor); if (this.text?.editor === editor) { this.activity(); return; } this.clear('hide'); this.textPreview?.dispose(); this.text?.dispose(); this.text = new TextPort(editor, this.activity); this.textPreview = new MonacoPreview(this.text); this.signature = ''; this.activity(); }
  detachMonaco(editor: any) { this.codeSync?.detachMonaco(editor); this.fim.detach(editor); if (this.text?.editor !== editor) return; this.clear('hide'); this.textPreview?.dispose(); this.text?.dispose(); this.text = undefined; this.textPreview = undefined; this.signature = ''; }
  private completeCodeHash(native: NativeView) {
    const key = canonicalJson([native.documentId, native.editVersion, native.contextKey]);
    if (this.codeMemo?.key !== key) { const data = this.project.serialize(); this.codeMemo = { key, hash: codeHash(data.project, data.metadata, native.contextKey) }; }
    return this.codeMemo.hash;
  }
  private async request() {
    if (!this.eligible()) return;
    this.clear('invalidate'); const epoch = this.epoch, fingerprint = this.fingerprint(true), native = this.read(), gate = this.transport.gate;
    this.state = { enabled: true, loading: true, accepting: false, message: '' }; this.publish();
    try {
      const base: ContextBase = { editorMode: native.editorMode, codeMode: native.codeMode, locale: native.locale, boardId: native.boardId };
      let blocks: BlockCapture | undefined, text: TextCapture | undefined;
      if (this.manual()) text = await this.text!.capture(base); else blocks = await this.blocks!.capture(base, native.targetId);
      const context = text?.context ?? blocks!.context;
      if (context.kind === 'blocks' && !context.templates.length) { this.clear('hide');  return; }
      const [hash, fullCodeHash] = await Promise.all([contextHash(context), this.completeCodeHash(native)]);
      const semanticKey = fullCodeHash + hash;
      if (epoch !== this.epoch || fingerprint !== this.fingerprint(true) || !this.eligible()) return;
      if (this.dismissed === semanticKey) { this.clear('hide'); return; }
      const request: CompletionRequest = { schemaVersion: '2', requestId: crypto.randomUUID(), project: gate.project,
        snapshot: { editorInstanceId: this.transport.editorInstanceId, documentId: native.documentId, editVersion: native.editVersion, contextEpoch: epoch, contextHash: hash }, context, cache: { codeHash: fullCodeHash, viewSeq: ++this.viewSeq } };
      const captured = { request, fingerprint, semanticKey, blocks, text }; this.capture = captured; this.pendingId = request.requestId;
      const response = await this.client.complete(request);
      if (this.capture !== captured || epoch !== this.epoch || fingerprint !== this.fingerprint(true) || !this.eligible()) return;
      const candidate = response.candidates[0];
      if (!candidate) {
        this.capture = undefined; this.state = { enabled: true, loading: false, accepting: false, message: '' }; this.publish();
        const polls = this.pendingPolls.get(semanticKey) ?? 0;
        if (response.cache.disposition === 'pending' && polls < 2) {
          this.pendingPolls.set(semanticKey, polls + 1); this.scheduler.reset(); this.scheduler.schedule(this.signature, this.eligible(), 'pending');
          if (this.pendingPolls.size > 16) this.pendingPolls.delete(this.pendingPolls.keys().next().value!);
        }
        return;
      }
      const source = candidate.source === 'llm' ? 'AI 建议' : '规则推荐';
      if (candidate.action.kind === 'insertBlock' && blocks) this.blockPreview!.show(blocks.templates.get(candidate.action.templateId)!, blocks, source);
      else if (candidate.action.kind === 'insertText' && text) { if (!this.textPreview!.show(candidate.action.text, text, source)) { this.clear('hide'); return; } }
      else { this.clear('hide'); return; }
      this.state = { enabled: true, loading: false, accepting: false, message: '', response }; this.publish();
    } catch { if (epoch === this.epoch) { this.clear('hide');  } }
  }
  private acceptanceReady() { return !!this.capture && !!this.state.response?.candidates[0] && !this.state.accepting && this.eligible() && (this.manual() ? !!this.text?.pointerInside() && !!this.textPreview?.visible() : !!this.blocks?.pointerInside() && !!this.blockPreview?.visible()) && this.capture.fingerprint === this.fingerprint(true); }
  private canAccept() { return this.acceptanceReady() && document.hasFocus() && this.owns(document.activeElement); }
  private prepareAccept(handoff: boolean) {
    if (!this.acceptanceReady()) return false;
    if (this.canAccept()) return true;
    if (!handoff) return false;
    if (this.manual()) this.text?.focus(); else this.blocks?.focus();
    return this.canAccept();
  }
  private async accept() {
    if (!this.canAccept()) return; const captured = this.capture!, candidate: Candidate = this.state.response!.candidates[0];
    this.state = { ...this.state, accepting: true }; this.publish();
    if (!await this.transport.permit(captured.request.requestId, candidate.id) || this.capture !== captured || !this.eligible() || !(this.manual() ? this.text?.pointerInside() : this.blocks?.pointerInside()) || !document.hasFocus() || !this.owns(document.activeElement) || captured.fingerprint !== this.fingerprint(true)) { this.clear('hide'); return; }
    this.capture = undefined; this.blockPreview?.hide(); this.textPreview?.hide();
    try {
      if (candidate.action.kind === 'insertText' && captured.text) this.text!.insert(candidate.action, captured.text);
      else if (candidate.action.kind === 'insertBlock' && captured.blocks) this.blocks!.insert(captured.blocks.templates.get(candidate.action.templateId)!, captured.blocks);
    } catch { /* Native editor rejected a stale candidate; no fallback mutation. */ }
    finally { this.signature = ''; this.clear('invalidate'); this.activity(); }
  }
  dispose() {
    if (this.disposed) return; this.hide(); this.disposed = true; this.fim.dispose(); this.codeSync?.dispose(); this.scheduler.dispose(); this.client.dispose(); this.transport.dispose(); this.keys.dispose(); this.blockPreview?.dispose(); this.textPreview?.dispose(); this.blocks?.dispose(); this.text?.dispose(); this.listeners.clear();
    document.removeEventListener('focusin', this.activity); document.removeEventListener('focusout', this.activity); document.removeEventListener('pointerup', this.afterPointer, true); document.removeEventListener('visibilitychange', this.visibility);
    window.removeEventListener('focus', this.activity); window.removeEventListener('pageshow', this.resume); window.removeEventListener('pagehide', this.hide);
  }
}
