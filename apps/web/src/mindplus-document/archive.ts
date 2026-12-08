import { Inflate, zipSync } from 'fflate';
import { assertProjectSize, projectExpandedMaxBytes } from '../ide-config.ts';

const utf8 = new TextDecoder('utf-8', { fatal: true });
const encoder = new TextEncoder();
const invalid = (message: string): never => { throw new Error(`完整文档归档无效：${message}。当前项目保持不变。`); };
const crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
  let next = value;
  for (let bit = 0; bit < 8; bit++) next = next & 1 ? 0xedb88320 ^ (next >>> 1) : next >>> 1;
  return next >>> 0;
});
function crc32(bytes: Uint8Array) {
  let value = 0xffffffff;
  for (const byte of bytes) value = crcTable[(value ^ byte) & 255]! ^ (value >>> 8);
  return (value ^ 0xffffffff) >>> 0;
}
export function logicalPath(name: string, directory = false) {
  if (!name || encoder.encode(name).length > 1024 || /[\x00-\x1f\x7f\\:]/.test(name) || name.startsWith('/')) invalid('路径不是安全的 POSIX 相对路径');
  const body = directory && name.endsWith('/') ? name.slice(0, -1) : name;
  if (body.split('/').some(part => !part || part === '.' || part === '..') || !directory && name.endsWith('/')) invalid('路径含空段或越界段');
  return name;
}
export function storagePath(name: string) {
  logicalPath(name);
  if (encoder.encode(name).length > 240 || !/^[A-Za-z0-9._/-]+$/.test(name)) invalid('实体路径超限或不是受限 ASCII 路径');
  return name;
}

export interface ZipFiles { files: Map<string, Uint8Array>; directories: string[] }
/** A bounded ZIP reader: central/local identities, sizes, CRC, duplicate paths and links are checked before use. */
export function readDocumentZip(input: ArrayBuffer): ZipFiles {
  assertProjectSize(input.byteLength);
  const bytes = new Uint8Array(input), view = new DataView(input);
  if (bytes.length < 22) invalid('ZIP 尾部缺失');
  let end = -1;
  for (let position = bytes.length - 22; position >= Math.max(0, bytes.length - 65557); position--) {
    if (view.getUint32(position, true) === 0x06054b50 && position + 22 + view.getUint16(position + 20, true) === bytes.length) { end = position; break; }
  }
  if (end < 0 || view.getUint16(end + 4, true) || view.getUint16(end + 6, true)) invalid('不支持跨卷 ZIP');
  const count = view.getUint16(end + 10, true), size = view.getUint32(end + 12, true), start = view.getUint32(end + 16, true);
  if (count !== view.getUint16(end + 8, true) || count > 40000 || start + size !== end) invalid('ZIP 目录计数或范围不符');
  const entries: { name: string; directory: boolean; offset: number; data: number; end: number; compressed: number; expanded: number; crc: number; method: number }[] = [];
  const names = new Set<string>(), files = new Map<string, Uint8Array>(), directories: string[] = [];
  let position = start, total = 0, regularFiles = 0;
  for (let index = 0; index < count; index++) {
    if (position + 46 > end || view.getUint32(position, true) !== 0x02014b50) invalid('ZIP 中央目录损坏');
    const flags = view.getUint16(position + 8, true), method = view.getUint16(position + 10, true);
    const crc = view.getUint32(position + 16, true), compressed = view.getUint32(position + 20, true), expanded = view.getUint32(position + 24, true);
    const length = view.getUint16(position + 28, true), extra = view.getUint16(position + 30, true), comment = view.getUint16(position + 32, true);
    const offset = view.getUint32(position + 42, true), attributes = view.getUint32(position + 38, true), mode = attributes >>> 16;
    if (position + 46 + length + extra + comment > end || view.getUint16(position + 34, true) || flags & 1 || ![0, 8].includes(method) ||
      compressed === 0xffffffff || expanded === 0xffffffff || offset === 0xffffffff || method === 8 && compressed === 0 || (attributes & 0x400) !== 0 || (mode & 0xf000) === 0xa000 ||
      mode && ![0, 0x4000, 0x8000].includes(mode & 0xf000)) invalid('ZIP 条目类型/压缩方式不支持');
    let name: string;
    try { name = utf8.decode(bytes.subarray(position + 46, position + 46 + length)); } catch { invalid('文件名不是 UTF-8'); }
    const directory = name!.endsWith('/'); logicalPath(name!, directory);
    if (!directory && ++regularFiles > 20000) invalid('ZIP 非目录条目超过限制');
    const normalized = name!.normalize('NFC').replace(/\/$/, '');
    if (names.has(normalized)) invalid('ZIP 路径重复或文件/目录冲突');
    names.add(normalized);
    if (directory && expanded) invalid('目录含非空内容');
    total += expanded;
    if (total > projectExpandedMaxBytes) invalid('实际展开量超过 256 MiB');
    if (offset + 30 > start || view.getUint32(offset, true) !== 0x04034b50 || view.getUint16(offset + 6, true) !== flags || view.getUint16(offset + 8, true) !== method) invalid('ZIP 本地头与目录不符');
    const localLength = view.getUint16(offset + 26, true), localExtra = view.getUint16(offset + 28, true), data = offset + 30 + localLength + localExtra;
    if (data + compressed > start || localLength !== length || !bytes.subarray(offset + 30, offset + 30 + length).every((byte, index) => byte === bytes[position + 46 + index])) invalid('ZIP 本地名称或内容越界');
    let entryEnd = data + compressed;
    if (flags & 8) {
      if (entryEnd + 12 > start) invalid('ZIP 数据描述缺失');
      if (view.getUint32(entryEnd, true) === 0x08074b50) entryEnd += 4;
      if (entryEnd + 12 > start || view.getUint32(entryEnd, true) !== crc || view.getUint32(entryEnd + 4, true) !== compressed || view.getUint32(entryEnd + 8, true) !== expanded) invalid('ZIP 数据描述不符');
      entryEnd += 12;
    } else if (view.getUint32(offset + 14, true) !== crc || view.getUint32(offset + 18, true) !== compressed || view.getUint32(offset + 22, true) !== expanded) invalid('ZIP 本地尺寸/CRC 不符');
    entries.push({ name: name!, directory, offset, data, end: entryEnd, compressed, expanded, crc, method });
    position += 46 + length + extra + comment;
  }
  if (position !== end) invalid('ZIP 目录尾部不符');
  const regular = new Set(entries.filter(entry => !entry.directory).map(entry => entry.name.normalize('NFC')));
  for (const entry of entries) {
    const parts = entry.name.normalize('NFC').replace(/\/$/, '').split('/'); parts.pop();
    while (parts.length) { if (regular.has(parts.join('/'))) invalid('ZIP 文件与目录前缀冲突'); parts.pop(); }
  }
  let cursor = 0;
  for (const entry of [...entries].sort((left, right) => left.offset - right.offset)) {
    if (entry.offset !== cursor) invalid('ZIP 有重叠或未登记内容');
    cursor = entry.end;
    let output: Uint8Array;
    if (entry.method === 0) output = bytes.slice(entry.data, entry.data + entry.compressed);
    else {
      const chunks: Uint8Array[] = []; let actual = 0;
      const inflate = new Inflate((chunk: Uint8Array) => {
        actual += chunk.length;
        if (actual > entry.expanded) invalid('ZIP 实际展开量与声明不符');
        chunks.push(chunk);
      });
      for (let offset = 0; offset < entry.compressed; offset += 16384) inflate.push(bytes.subarray(entry.data + offset, entry.data + Math.min(entry.compressed, offset + 16384)), offset + 16384 >= entry.compressed);
      output = new Uint8Array(actual); let next = 0;
      for (const chunk of chunks) { output.set(chunk, next); next += chunk.length; }
    }
    if (output.length !== entry.expanded || crc32(output) !== entry.crc) invalid('ZIP 实际尺寸或 CRC 不符');
    if (entry.directory) directories.push(entry.name); else files.set(entry.name, output);
  }
  if (cursor !== start) invalid('ZIP 存在未登记本地条目');
  return { files, directories };
}

/** Validate duplicate object keys without evaluating code or imposing a new depth limit. */
export function strictJson(bytes: Uint8Array, maximum: number, label: string): unknown {
  if (bytes.length > maximum) invalid(`${label} 超过限制`);
  let source: string;
  try { source = utf8.decode(bytes); } catch { return invalid(`${label} 不是严格 UTF-8`); }
  let position = 0;
  type Frame = { state: 'value'|'value-or-end'|'key'|'key-or-end'|'colon'|'comma'|'done'; object: boolean; keys: Set<string> };
  const stack: Frame[] = [{ state: 'value', object: false, keys: new Set() }];
  const skip = () => { while (/[\x20\t\r\n]/.test(source[position] ?? '') && position < source.length) position++; };
  const string = () => {
    const start = position++;
    while (position < source.length) { const value = source[position++]; if (value === '\\') position++; else if (value === '"') return JSON.parse(source.slice(start, position)) as string; }
    return invalid(`${label} 字符串未结束`);
  };
  const complete = () => { stack[stack.length - 1]!.state = stack.length === 1 ? 'done' : 'comma'; };
  try {
    while (stack.length) {
      skip(); const frame = stack[stack.length - 1]!, token = source[position];
      if (frame.state === 'done') { if (position !== source.length) invalid(`${label} 含尾随 JSON`); break; }
      if (frame.state === 'key' || frame.state === 'key-or-end') {
        if (token === '}' && frame.state === 'key-or-end') { position++; stack.pop(); complete(); continue; }
        if (token !== '"') invalid(`${label} 对象键无效`);
        const key = string(); if (frame.keys.has(key)) invalid(`${label} 有重复 JSON 键 ${key}`);
        frame.keys.add(key); frame.state = 'colon'; continue;
      }
      if (frame.state === 'colon') { if (token !== ':') invalid(`${label} 缺少冒号`); position++; frame.state = 'value'; continue; }
      if (frame.state === 'comma') {
        if (token === (frame.object ? '}' : ']')) { position++; stack.pop(); complete(); continue; }
        if (token !== ',') invalid(`${label} 缺少分隔符`);
        position++; frame.state = frame.object ? 'key' : 'value'; continue;
      }
      if (token === ']' && frame.state === 'value-or-end') { position++; stack.pop(); complete(); continue; }
      if (token === '{' || token === '[') { position++; stack.push({ state: token === '{' ? 'key-or-end' : 'value-or-end', object: token === '{', keys: new Set() }); continue; }
      if (token === '"') string();
      else {
        const value = /^(?:true|false|null|-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(source.slice(position));
        if (!value) invalid(`${label} JSON 值无效`); position += value![0].length;
      }
      complete();
    }
    return JSON.parse(source);
  } catch (error) { return invalid(`${label}：${error instanceof Error ? error.message : String(error)}`); }
}

function packZip(files: ReadonlyMap<string, Uint8Array>, validatePath:(path:string)=>unknown): ArrayBuffer {
  let expanded = 0;
  for (const [name, bytes] of files) { validatePath(name); expanded += bytes.length; }
  if (expanded > projectExpandedMaxBytes || files.size > 20000) invalid('文档总内容超过限制');
  const result = zipSync(Object.fromEntries(files), { level: 6 }); assertProjectSize(result.byteLength);
  return result.buffer.slice(result.byteOffset, result.byteOffset + result.byteLength) as ArrayBuffer;
}
export function packDocumentZip(files: ReadonlyMap<string, Uint8Array>): ArrayBuffer { return packZip(files,storagePath); }
/** VM/ordinary OB logical projection; never the C1 physical storage writer. */
export function packProjectProjection(files:ReadonlyMap<string,Uint8Array>):ArrayBuffer { return packZip(files,logicalPath); }
export async function sha256(bytes: Uint8Array) {
  const result = await crypto.subtle.digest('SHA-256', bytes as Uint8Array<ArrayBuffer>);
  return [...new Uint8Array(result)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}
