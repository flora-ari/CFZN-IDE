import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import { assertProjectSize, projectExpandedMaxBytes, projectJsonMaxBytes } from './ide-config.ts';
import { validateEditorMetadata } from './editor-archive.ts';
import { normalizeMindProject } from './mindplus-project.ts';

export const importFileAccept = '.ob,.sb3,.mp,.mpcode';
const suffix = /\.(ob|sb3|mp|mpcode)$/i;
export const importProjectTitle = (name: string) => name.replace(suffix, '').trim().slice(0, 100) || '导入项目';
type Json = Record<string, any>;
export interface ImportPage { id: string; label: string; mode: string }
export interface ImportAnalysis {
  format: 'original' | 'mindplus-1' | 'mindplus-2';
  importMode?: string;
  requiresWebAbi?: boolean;
  pages: ImportPage[];
  defaultPageId: string;
  normalize(pageId: string): ArrayBuffer;
}
const object = (value: unknown): value is Json => !!value && typeof value === 'object' && !Array.isArray(value);
function json(bytes: Uint8Array | undefined, name: string): Json {
  if (!bytes) throw new Error(`项目归档缺少 ${name}。`);
  try { const value: unknown = JSON.parse(strFromU8(bytes)); if (object(value)) return value; } catch { /* Report the entry, not parser internals. */ }
  throw new Error(`${name} 不是有效的项目对象。`);
}
function unpack(bytes: ArrayBuffer, include: (name: string) => boolean) {
  assertProjectSize(bytes.byteLength);
  let expanded = 0;
  return unzipSync(new Uint8Array(bytes), { filter: file => {
    expanded += file.originalSize;
    if (expanded > projectExpandedMaxBytes) throw new Error('项目归档展开后超过 256 MiB。');
    if (file.name === 'project.json' && file.originalSize > projectJsonMaxBytes) throw new Error('project.json 超过 5 MiB。');
    return include(file.name);
  } });
}
function modeInfo(id: string, mode: string): ImportPage {
  const label = ({ realtime: '实时模式', upload: '上传模式', 'python-block': 'Python 模式',
    'micropython-block': 'MicroPython 模式' } as Record<string, string>)[mode] || `未支持模式（${mode || '未知'}）`;
  return { id, mode, label };
}
function legacyMode(page: Json, index?: number): string {
  const info = page.pageInfo;
  const pageIndex = index ?? info?.page;
  const language = info?.codeLanguage ?? page.language;
  if (pageIndex === 0) return 'realtime';
  if (pageIndex === 1) return language === 'micropython' ? 'micropython-block' : 'upload';
  if (pageIndex === 2) return 'python-block';
  // Very early Mind+ SB3s lack pageInfo. Only actual known hardware prefixes
  // establish upload mode; standard Scratch remains a stage project.
  return (page.extensions ?? []).some((id: unknown) => id === 'arduino') ? 'upload' : 'realtime';
}

// Only file import calls this analysis. LOAD_PROJECT, cases and NEW_PROJECT keep their existing paths.
export function analyzeImportProject(name: string, bytes: ArrayBuffer): ImportAnalysis {
  if (!suffix.test(name)) throw new Error('请选择 .ob、.sb3、.mp 或 .mpcode 项目文件。');
  assertProjectSize(bytes.byteLength);
  const ext = name.match(suffix)![1]!.toLowerCase();
  const original = (): ImportAnalysis => ({ format: 'original', pages: [modeInfo('project', 'realtime')], defaultPageId: 'project', normalize: () => bytes });
  if (ext === 'ob') return original();
  const entries = unpack(bytes, name => name === 'project.json' || name === 'config.json');
  const root = json(entries['project.json'], 'project.json');
  if (ext === 'sb3' && ['upload', 'realtime'].includes(root.programMode) && object(root.device) && Array.isArray(root.deviceExtensions)) return original();
  let config: Json | undefined;
  try { config = entries['config.json'] ? json(entries['config.json'], 'config.json') : undefined; }
  catch (error) { if (ext === 'mpcode') throw error; }
  const paged = ['page0', 'page1', 'page2'].some(id => Object.hasOwn(root, id));
  const newer = !paged && !object(root.pageInfo) && object(config?.appInfo);
  const dedicated = (root.targets ?? []).some((target: Json) =>
    ['strings', 'mcvariables'].some(key => object(target[key]) && Object.keys(target[key]).length) ||
    Object.values(target.blocks ?? {}).some((block: any) => typeof block?.opcode === 'string' &&
      (/^(dev-|ext-)/.test(block.opcode) || block.opcode.includes('.') || ['control_loop', 'control_if_else_special', 'data_string', 'data_setStringto', 'data_stringmc', 'data_setStringtomc'].includes(block.opcode))));
  const legacy = paged || object(root.pageInfo) || dedicated || (root.thirdExtensions?.length > 0) ||
    ext === 'mp' && /mindplus|mind-desktop/i.test(String(root.meta?.agent ?? ''));
  if (ext === 'sb3' && !newer && !legacy) return original();
  if (ext === 'mpcode' && !newer) throw new Error('Mind+ .mpcode 缺少 config.json/appInfo。');
  if (!newer && !legacy) throw new Error('未识别到受支持的 Mind+ 项目结构。');
  const projects = new Map<string, Json>();
  let pages: ImportPage[];
  if (paged) {
    pages = ['page0', 'page1', 'page2'].filter(id => Object.hasOwn(root, id)).map(id => {
      const project = root[id];
      if (!object(project) || !Array.isArray(project.targets)) throw new Error(`Mind+ ${id} 的项目结构无效。`);
      projects.set(id, project);
      return modeInfo(id, legacyMode(project, Number(id.slice(-1))));
    });
  } else {
    if (!Array.isArray(root.targets)) throw new Error('Mind+ 项目缺少 targets。');
    projects.set('project', root);
    pages = [modeInfo('project', newer ? String(config!.appInfo.id ?? '') : legacyMode(root))];
  }
  const defaultPageId = pages.find(page => page.id === `page${root.pageIndex}`)?.id ?? pages[0]!.id;
  let importMode: string;
  if (newer) importMode = String(config!.appInfo.id ?? '');
  else if (typeof root.pageIndex === 'number' || object(root.pageInfo)) {
    const index = typeof root.pageIndex === 'number' ? root.pageIndex : root.pageInfo.page;
    if (!Number.isInteger(index) || index < 0 || index > 2) throw new Error('Mind+ 项目的模式索引无效。');
    const source = paged ? projects.get(`page${index}`) : root;
    if (!source) throw new Error(`Mind+ 项目缺少模式对应的 page${index}。`);
    // A numeric root index takes precedence over a page's stale pageInfo.page.
    importMode = legacyMode({ ...source, pageInfo: { ...source.pageInfo, page: index } }, index);
  } else {
    if (paged) throw new Error('Mind+ 多页项目缺少有效的模式索引。');
    importMode = legacyMode(root);
  }
  const requiresWebAbi = newer && root.meta?.refactorVersion === true &&
    (root.extensions ?? []).some((id: unknown) => typeof id === 'string' && /^(dev|ext)-[^/]+@[^/]+$/.test(id));
  return { format: newer ? 'mindplus-2' : 'mindplus-1', importMode, pages, defaultPageId, requiresWebAbi, normalize(pageId) {
    const page = pages.find(page => page.id === pageId), source = projects.get(pageId);
    if (!page || !source) throw new Error('请选择文件中列出的模式。');
    if (page.mode !== 'realtime' && page.mode !== 'upload') throw new Error(`暂不支持导入 ${page.label}：当前 IDE 没有对应运行环境。`);
    const files = unpack(bytes, () => true);
    const { project, metadata } = normalizeMindProject(source, page.mode, newer, files);
    const output: Record<string, Uint8Array> = {};
    // Emit only the selected project's referenced media. Never load embedded extension JavaScript.
    for (const target of project.targets) for (const asset of [...target.costumes ?? [], ...target.sounds ?? []]) {
      const assetName = asset.md5ext || (asset.assetId && asset.dataFormat && `${asset.assetId}.${asset.dataFormat}`);
      if (typeof assetName !== 'string' || !assetName) throw new Error('Mind+ 素材缺少有效的资源引用。');
      const paths = files[assetName] ? [assetName] : Object.keys(files).filter(path => path.endsWith('/' + assetName));
      if (paths.length !== 1) throw new Error(`Mind+ 项目素材缺失或引用不唯一：${assetName}。`);
      output[assetName] = files[paths[0]!]!;
      asset.md5ext = assetName;
      if (asset.textLayerMD5) {
        if (!files[asset.textLayerMD5]) throw new Error(`Mind+ 项目素材缺失：${asset.textLayerMD5}。`);
        output[asset.textLayerMD5] = files[asset.textLayerMD5];
      }
    }
    output['project.json'] = strToU8(JSON.stringify(project));
    output['cfzn/editor.json'] = strToU8(JSON.stringify(validateEditorMetadata(metadata)));
    if (output['project.json'].byteLength > projectJsonMaxBytes) throw new Error('project.json 超过 5 MiB。');
    if (Object.values(output).reduce((size, entry) => size + entry.byteLength, 0) > projectExpandedMaxBytes) throw new Error('项目归档展开后超过 256 MiB。');
    const result = zipSync(output, { level: 6 });
    assertProjectSize(result.byteLength);
    return result.buffer as ArrayBuffer;
  } };
}

export function selectImportPage(analysis: ImportAnalysis, currentMode: unknown): string {
  if (analysis.format === 'original') return analysis.defaultPageId;
  if (currentMode !== 'realtime' && currentMode !== 'upload') throw new Error('无法读取编辑器当前的编程模式，请稍后重试导入。');
  const mode = analysis.importMode;
  if (mode === 'python-block' || mode === 'micropython-block') throw new Error(`暂不支持导入 ${modeInfo('', mode).label}：当前 IDE 没有对应运行环境。`);
  if (mode !== 'realtime' && mode !== 'upload') throw new Error('Mind+ 项目的模式未知，无法导入。');
  if (mode !== currentMode) throw new Error(`该项目属于${modeInfo('', mode).label}，请切换到${modeInfo('', mode).label}后再导入。`);
  const id = analysis.pages.some(page => /^page[012]$/.test(page.id)) ? (mode === 'upload' ? 'page1' : 'page0') : 'project';
  const selected = analysis.pages.find(page => page.id === id && page.mode === mode);
  if (!selected) throw new Error(`Mind+ 项目缺少${modeInfo('', mode).label}对应的页面。`);
  return selected.id;
}
export const normalizeImportProject = (analysis: ImportAnalysis, pageId: string) => analysis.normalize(pageId);
