import type { PackageIdentity } from '../../../../../packages/mindplus-web-abi/index.d.ts';
import type { DocumentPackage, Binding, FileId } from '../../mindplus-document/types.ts';
import { logicalPath, strictJson, sha256 } from '../../mindplus-document/archive.ts';
import { packageIdentity, ImplementationRegistry, reviewedWebMember } from './implementation-registry.ts';
import type { WebMode } from './types.ts';
import type { CatalogSource } from './catalog-source.ts';

export interface WebPackageBinding {
  readonly identity: PackageIdentity;
  readonly config: Readonly<Record<string, unknown>>;
  readonly package: DocumentPackage;
  readonly bindings: readonly Binding[];
  /** Each call owns its bytes; callers never mutate the captured package. */
  files(): ReadonlyMap<string, Uint8Array>;
}
const encode = (value: unknown) => new TextEncoder().encode(JSON.stringify(value));
const utf8 = (a: string, b: string) => { const x = new TextEncoder().encode(a), y = new TextEncoder().encode(b); for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i]! - y[i]!; return x.length - y.length; };
const object = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);
function immutable<T>(value: T): T { if (value && typeof value === 'object') { Object.values(value).forEach(immutable); Object.freeze(value); } return value; }

/** Pure archive preflight. Inert project JS is checked/preserved, never evaluated. */
export async function bindWebPackages(mode: WebMode, resourceIds: readonly string[], archive: ReadonlyMap<string, Uint8Array>, registry: ImplementationRegistry): Promise<readonly WebPackageBinding[]> {
  const owned = new Map([...archive].map(([path, bytes]) => [logicalPath(path), bytes.slice()]));
  const ids = [...new Set(resourceIds)], result: WebPackageBinding[] = [];
  for (const resourceId of ids) {
    const implementation = registry.find(mode, resourceId), source = implementation.source, identity = packageIdentity(source);
    const members = [...owned].filter(([path]) => path.startsWith(resourceId + '/')).map(([path, bytes]) => ({ path: path.slice(resourceId.length + 1), fullPath: path, bytes }));
    const configEntry = members.find(member => member.path === 'config.json'), mainEntry = members.find(member => member.path === 'main.js');
    if (!configEntry || !mainEntry) throw new Error('归档缺少精确网页包成员：' + resourceId);
    if (configEntry.bytes.length !== source.config!.bytes || mainEntry.bytes.length !== source.main!.bytes || await sha256(configEntry.bytes) !== identity.configSha256 || await sha256(mainEntry.bytes) !== identity.mainSha256) throw new Error('工程内网页包与可信供应摘要不符：' + resourceId);
    const config = strictJson(configEntry.bytes, 8 * 1024 ** 2, 'web config.json');
    const expectedUrl=`https://resource.mindplus.top/mindplus/${mode}/${source.kind==='device'?'devices':'extensions'}/${resourceId}/config.json`;
    // Some exact original extension configs omit isDevice. Admission comes
    // from the fixed directory + exact original URL/bytes, not a default false
    // value written into the user's source metadata.
    const knownKind=object(config)&&(source.kind==='device'?config.isDevice===true:config.isDevice===false||!Object.hasOwn(config,'isDevice'));
    if (!object(config) || !knownKind || source.config!.sourceUrl!==expectedUrl || config.id !== source.id || config.author !== source.author || config.version !== source.version || config.main !== 'main.js') throw new Error('网页包配置身份或类型不符：' + resourceId);
    const rows = [];
    for (const member of members) {
      const expected=reviewedWebMember(mode,resourceId,member.path),hash=await sha256(member.bytes);
      if(!expected||expected.sha256!==hash||expected.sizeBytes!==member.bytes.length)throw new Error('未知包成员或成员摘要不符：'+resourceId+'/'+member.path);
      rows.push({ ...member, hash });
    }
    rows.sort((a, b) => utf8(a.path, b.path));
    const contentSha256 = await sha256(encode(rows.map(row => [row.path, row.hash, row.bytes.length])));
    const kind = source.kind === 'device' ? 'device' : 'extension', language = mode === 'upload' ? 'cpp' : 'javascript';
    const record: DocumentPackage = { id: 'pkg-' + await sha256(encode([kind, resourceId, source.version, language, contentSha256])), kind, origin: 'embedded', sourceId: resourceId, version: source.version, language,
      files: rows.map(row => ({ path: row.path, fileId: `sha256:${row.hash}` as FileId })), contentSha256 };
    const files = new Map(rows.map(row => [row.fullPath, row.bytes]));
    result.push(Object.freeze({ identity, config: immutable(config), package: immutable(record), bindings: immutable(rows.map(row => ({ path: row.fullPath, fileId: `sha256:${row.hash}` as FileId }))), files: () => new Map([...files].map(([path, bytes]) => [path, bytes.slice()])) }));
  }
  return Object.freeze(result);
}

/** Original web exports need not embed package code. Hydrate only the candidate
 * from pinned same-origin objects; never mutate original archive/source entries. */
export async function hydrateWebPackages(mode: WebMode, resourceIds: readonly string[], archive: ReadonlyMap<string, Uint8Array>, registry: ImplementationRegistry, source: CatalogSource) {
  const candidate = new Map<string,Uint8Array>([...archive].map(([path,bytes])=>[path,bytes.slice()]));
  for(const resourceId of new Set(resourceIds)){
    const entry=registry.find(mode,resourceId).source;
    if(!entry.config||!entry.main)throw new Error('网页精确包资源尚未供应：'+resourceId);
    for(const[path,reference]of[[resourceId+'/config.json',entry.config],[resourceId+'/main.js',entry.main]]as const)if(!candidate.has(path))candidate.set(path,await source.bytes(reference));
  }
  const packages=await bindWebPackages(mode,resourceIds,candidate,registry);
  return Object.freeze({files:candidate,packages});
}

/** Selection/export adds real package files without inventing a Mind+ source. */
export function withWebPackageFiles(archive: ReadonlyMap<string, Uint8Array>, packages: readonly WebPackageBinding[]) {
  const files = new Map<string, Uint8Array>([...archive].map(([path, bytes]) => [path, bytes.slice()]));
  for (const binding of packages) for (const [path, bytes] of binding.files()) {
    const old = files.get(path);
    if (old && (old.length !== bytes.length || old.some((value, index) => value !== bytes[index]))) throw new Error('包资源与当前工程路径冲突：' + path);
    files.set(path, bytes);
  }
  return files;
}
