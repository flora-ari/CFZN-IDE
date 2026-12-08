import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';
import { assertProjectSize, projectExpandedMaxBytes, projectJsonMaxBytes } from './ide-config.ts';

function unpackProject(bytes: ArrayBuffer, include: (name: string, size: number) => boolean) {
  assertProjectSize(bytes.byteLength);
  let expanded = 0;
  return unzipSync(new Uint8Array(bytes), { filter: file => {
    expanded += file.originalSize;
    if (expanded > projectExpandedMaxBytes) throw new Error('项目归档展开后超过 256 MiB。');
    if (file.name === 'project.json' && file.originalSize > projectJsonMaxBytes) throw new Error('project.json 超过 5 MiB。');
    return include(file.name, file.originalSize);
  } });
}
export function assertProjectArchive(bytes: ArrayBuffer) { unpackProject(bytes, () => false); }
function packProject(files: Record<string, Uint8Array>) {
  if (files['project.json']?.byteLength > projectJsonMaxBytes) throw new Error('project.json 超过 5 MiB。');
  if (Object.values(files).reduce((size, file) => size + file.byteLength, 0) > projectExpandedMaxBytes) throw new Error('项目归档展开后超过 256 MiB。');
  const bytes = zipSync(files, { level: 6 });
  assertProjectSize(bytes.byteLength);
  return bytes;
}

export interface EditorMetadata { version: 1; codeMode: 'generated' | 'manual'; manualSource?: string }
export const defaultEditorMetadata = (): EditorMetadata => ({ version: 1, codeMode: 'generated' });
const entry = 'cfzn/editor.json';
export function validateEditorMetadata(value: unknown): EditorMetadata {
  const v = value as EditorMetadata | null;
  if (!v || v.version !== 1 || !['generated', 'manual'].includes(v.codeMode) ||
    (v.manualSource !== undefined && (typeof v.manualSource !== 'string' || strToU8(v.manualSource).length > 1024 * 1024)) ||
    (v.codeMode === 'manual' && typeof v.manualSource !== 'string')) throw new Error('cfzn/editor.json 无效或版本不受支持，当前项目保持不变。');
  return { version: 1, codeMode: v.codeMode, ...(v.manualSource === undefined ? {} : { manualSource: v.manualSource }) };
}
export function readEditorMetadata(bytes: ArrayBuffer): EditorMetadata {
  const files = unpackProject(bytes, (name, size) => {
    if (name !== entry) return false;
    // JSON escapes can expand one source byte to six bytes (for example NUL -> \u0000).
    if (size > 6 * 1024 * 1024 + 4096) throw new Error('代码草稿元数据超过限制。');
    return true;
  });
  if (!files[entry]) return defaultEditorMetadata();
  try { return validateEditorMetadata(JSON.parse(strFromU8(files[entry]))); }
  catch (e) { throw new Error(`无法读取代码草稿：${e instanceof Error ? e.message : String(e)}`); }
}
export async function addEditorMetadata(archive: Promise<Blob>, metadata: EditorMetadata): Promise<Blob> {
  const captured = validateEditorMetadata(metadata);
  const blob = await archive;
  assertProjectSize(blob.size);
  const files = unpackProject(await blob.arrayBuffer(), () => true);
  files[entry] = strToU8(JSON.stringify(captured));
  const result = packProject(files);
  return new Blob([result as Uint8Array<ArrayBuffer>], { type: 'application/x.openblock.ob' });
}

export function readProjectModuleReferences(bytes: ArrayBuffer): unknown {
  const files = unpackProject(bytes, name => name === 'project.json');
  return files['project.json'] && JSON.parse(strFromU8(files['project.json'])).deviceExtensions;
}

// Only new-project callers use this template; loading an existing archive stays unchanged.
export function newProjectArchive(bytes: ArrayBuffer, upload: boolean): ArrayBuffer {
  if (!upload) return bytes;
  const files = unpackProject(bytes, () => true);
  const project = JSON.parse(strFromU8(files['project.json']!));
  project.programMode = 'upload';
  const target = project.targets.find((entry: any) => !entry.isStage);
  if (!target) throw new Error('默认项目缺少可编辑角色。');
  if (!project.targets.some((entry: any) => Object.values(entry.blocks ?? {}).some((block: any) => block.opcode === 'event_whenarduinobegin'))) {
    target.blocks[crypto.randomUUID()] = { opcode: 'event_whenarduinobegin', next: null, parent: null,
      inputs: {}, fields: {}, shadow: false, topLevel: true, x: 64, y: 64 };
  }
  files['project.json'] = strToU8(JSON.stringify(project));
  return packProject(files).buffer as ArrayBuffer;
}

export function archiveWithoutController(bytes: ArrayBuffer): ArrayBuffer {
  const files = unpackProject(bytes, () => true);
  const project = JSON.parse(strFromU8(files['project.json']!));
  if (project.deviceExtensions?.length) throw new Error('请先移除已加载模块。');
  project.device = { deviceId: null, type: null, pnpIdList: [] };
  files['project.json'] = strToU8(JSON.stringify(project));
  return packProject(files).buffer as ArrayBuffer;
}
