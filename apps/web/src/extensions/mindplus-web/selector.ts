import type { BoardContext, GroupKey, NativeFacts, Platform, RawCatalogEntry, StatusFilter, TagConfig, TagSelection, Variant, VariantGroup, VersionKey, WebMode } from './types.ts';

export const versionToken = (key: VersionKey) => JSON.stringify([key.mode, key.kind, key.resourceId]);
export const groupToken = (key: GroupKey) => JSON.stringify([key.mode, key.kind, key.author, key.id]);
export const originalGroupId = (key: GroupKey) => `${key.kind === 'device' ? 'dev' : 'ext'}-${key.author}-${key.id}`;
const has = (set: ReadonlySet<string> | undefined, variant: Variant) => !!set?.has(versionToken(variant.key));

/** Source72.b: exactly three parseInt segments, including its NaN behaviour. */
export function compareHookVersion(left: string, right: string) {
  const a = left.split('.'), b = right.split('.');
  const x = [parseInt(a[0]!), parseInt(a[1]!), parseInt(a[2]!)], y = [parseInt(b[0]!), parseInt(b[1]!), parseInt(b[2]!)];
  if (x[0]! > y[0]!) return 1; if (x[0]! < y[0]!) return -1;
  if (x[1]! > y[1]!) return 1; if (x[1]! < y[1]!) return -1;
  if (x[2]! > y[2]!) return 1; if (x[2]! < y[2]!) return -1; return 0;
}
/** Source57.a: all Number segments, falsy/NaN treated as zero. Not semver. */
export function compareCardVersion(left: string, right: string) {
  const a = left.split('.').map(Number), b = right.split('.').map(Number);
  for (let index = 0; index < Math.max(a.length, b.length); index++) {
    const x = a[index] || 0, y = b[index] || 0;
    if (x < y) return -1; if (x > y) return 1;
  }
  return 0;
}
/** Source98's remote-device filter. It is not applied to remote modules. */
export function supportsPlatform(platforms: readonly string[] | undefined, { os, arch }: Platform) {
  return !!platforms?.some(value => {
    if (value === 'all') return true;
    if (value === 'win' && (os === 'windows' && (arch === 'x64' || arch === 'x86') || os === 'harmony' && arch === 'arm')) return true;
    if (value === 'windows-x86') return os === 'windows' && (arch === 'x64' || arch === 'x86');
    return ['windows-x64', 'windows-arm64', 'macos-x64', 'macos-arm64', 'linux-x64', 'linux-arm64', 'linux-loong64', 'linux-riscv64', 'linux-mips64', 'harmonyos-x64', 'harmonyos-arm64', 'harmonyos-loong64', 'harmonyos-riscv64', 'harmonyos-mips64', 'chromeos-x64', 'chromeos-arm64'].includes(value) && value === `${os}-${arch}`;
  });
}
/** Source157.A current-board predicate; its ^/~ slicing is intentionally literal. */
export function supportsBoard(raw: RawCatalogEntry, board: BoardContext | null, mode: WebMode) {
  if (mode === 'realtime' && raw.isSupportStage) return true;
  if (!board) return false;
  if (compareCardVersion(board.config.meta?.runtimeVersion || '0.0.1', raw.meta?.runtimeVersion || '0.0.1') === -1) return false;
  if (mode === 'upload' && raw.supportArch) {
    const fqbn = board.config.boardConfig?.board;
    if (!fqbn) return false;
    if (raw.supportArch.includes('all')) return true;
    return raw.supportArch.includes(fqbn.slice(0, fqbn.lastIndexOf(':')));
  }
  if (!raw.supportDevices || !Object.keys(raw.supportDevices).length) return true;
  const requested = raw.supportDevices[board.deviceId], actual = board.version;
  if (!requested) return false;
  if (requested === actual || requested === '*') return true;
  // Do not replace with module72.a's different generic range algorithm.
  if (requested.startsWith('^')) return compareCardVersion(actual.slice(0, actual.lastIndexOf('.')), requested.slice(1).slice(0, actual.lastIndexOf('.'))) >= 0;
  if (requested.startsWith('~')) return compareCardVersion(actual.slice(0, actual.indexOf('.')), requested.slice(1).slice(0, actual.indexOf('.'))) >= 0;
  return false;
}

/** Source merge order and original Object.values version enumeration. */
export function mergeVariants(builtin: readonly Variant[], local: readonly Variant[], remote: readonly Variant[], platform: Platform): readonly VariantGroup[] {
  const groups = new Map<string, { key: GroupKey; versions: Record<string, Variant> }>();
  const own = (input: Variant) => { const value = structuredClone(input); const freeze = (item: any) => { if (item && typeof item === 'object') { Object.values(item).forEach(freeze); Object.freeze(item); } }; freeze(value); return value; };
  for (const [sourceIndex, source] of [builtin, local, remote].entries()) for (const input of source) {
    const variant = own(input);
    if (sourceIndex === 2 && variant.key.kind === 'device' && !supportsPlatform(variant.raw.supportPlatforms, platform)) continue;
    const key = groupToken(variant.group); let group = groups.get(key);
    if (!group) { group = { key: variant.group, versions: Object.create(null) }; groups.set(key, group); }
    if (sourceIndex < 2 || !Object.hasOwn(group.versions, variant.version)) group.versions[variant.version] = variant;
  }
  return Object.freeze([...groups.values()].map(group => Object.freeze({ key: group.key, versions: Object.freeze(Object.values(group.versions).sort((a, b) => compareHookVersion(a.version, b.version))) })));
}
export function loaded(variant: Variant, facts: NativeFacts) { return has(facts.loaded, variant) || !!facts.loadedGroups?.has(groupToken(variant.group)); }
export function chooseCardVersion(group: VariantGroup, facts: NativeFacts, board: BoardContext | null): Variant {
  const items = [...group.versions].sort((a, b) => compareCardVersion(a.version, b.version));
  if (!items.length) throw new Error('目录版本组为空。');
  const pending = items.find(item => has(facts.pendingDownloads, item)); if (pending) return pending;
  let active: Variant | undefined; for (const item of items) if (loaded(item, facts)) active = item;
  if (active) return active;
  const test = items.find(item => has(facts.test, item)); if (test) return test;
  let candidates = items;
  if (group.key.kind !== 'device') { const supported = items.filter(item => supportsBoard(item.raw, board, item.key.mode)); if (supported.length) candidates = supported; }
  const downloaded = candidates.filter(item => has(facts.downloaded, item)); if (downloaded.length) candidates = downloaded;
  return candidates[candidates.length - 1]!;
}
export function selectPageKind(groups: readonly VariantGroup[], page: 'device' | 'extension' | 'stage') {
  return groups.filter(group => page === 'device' ? group.key.kind === 'device' : group.key.kind === 'extension' && group.versions.some(item => page === 'stage' ? item.raw.isSupportStage || !item.raw.supportDevices || !Object.keys(item.raw.supportDevices).length : !item.raw.isSupportStage));
}
export function orderGroups(groups: readonly VariantGroup[], tags: TagConfig, facts: NativeFacts, compare = (left: string, right: string) => left.localeCompare(right)) {
  const versions = groups.map(group => Object.freeze({ key: group.key, versions: Object.freeze([...group.versions].sort((a, b) => compareCardVersion(a.version, b.version))) }));
  const weight = (group: VariantGroup) => { const value = tags[originalGroupId(group.key)]?.weights; return typeof value === 'number' ? value : 50; };
  return Object.freeze(versions.sort((a, b) => {
    const at = a.versions.some(item => has(facts.test, item)), bt = b.versions.some(item => has(facts.test, item));
    if (at !== bt) return at ? -1 : 1;
    const difference = weight(a) - weight(b);
    return difference !== 0 ? -difference : compare(a.versions[0]?.raw.id || '', b.versions[0]?.raw.id || '');
  }));
}
function status(item: Variant, filter: StatusFilter, facts: NativeFacts, board: BoardContext | null) {
  switch (filter) {
    case 'isOffice': return item.raw.author === 'DFRobot';
    case 'isFavorite': return !!facts.favorites?.has(item.raw.id);
    case 'isLoaded': return loaded(item, facts);
    case 'isDownloaded': return has(facts.downloaded, item);
    case 'isSupportCurrentDevice': return supportsBoard(item.raw, board, item.key.mode);
  }
}
export function filterStatus(groups: readonly VariantGroup[], filters: readonly StatusFilter[], facts: NativeFacts, board: BoardContext | null) {
  return groups.filter(group => group.versions.some(item => filters.every(filter => status(item, filter, facts, board))));
}
export function filterTags(groups: readonly VariantGroup[], selected: Readonly<Record<string, TagSelection>>, tags: TagConfig) {
  const active = Object.entries(selected).filter(([, selection]) => selection.values.length);
  if (!active.length || !Object.keys(tags).length) return [...groups];
  return groups.filter(group => {
    const config = tags[originalGroupId(group.key)];
    return !!config && active.every(([key, selection]) => {
      const values = config[key];
      return Array.isArray(values) && (selection.checkbox ? selection.values.some(value => values.includes(value)) : selection.values.length === 1 && values.includes(selection.values[0]));
    });
  });
}
/** Original picker guard: if already at five, a growth is rejected (no mutation). */
export function selectTags(selected: Readonly<Record<string, TagSelection>>, key: string, selection: TagSelection) {
  const old = selected[key], count = Object.values(selected).reduce((sum, item) => sum + item.values.length, 0);
  if ((!old || old.values.length < selection.values.length) && count >= 5) return null;
  return Object.freeze({ ...selected, [key]: Object.freeze({ checkbox: selection.checkbox, values: Object.freeze([...selection.values]) }) });
}
export function searchGroups(groups: readonly VariantGroup[], query: string, builtinMessage: (message: unknown) => string = () => '') {
  if (query === '') return [...groups]; const keyword = query.toUpperCase();
  return groups.filter(group => group.versions.some(item => {
    const { name, description, sku } = item.raw;
    if (item.key.kind !== 'device' && item.raw.isBuiltinScratch) {
      const text = (value: unknown) => typeof value === 'string' ? value : builtinMessage(value);
      return text(name).toUpperCase().includes(keyword) || text(description).toUpperCase().includes(keyword);
    }
    const localized = (value: unknown) => value && typeof value === 'object' ? ['zh-cn', 'en'].map(locale => (value as Record<string, unknown>)[locale]).filter((text): text is string => typeof text === 'string') : [];
    return [...localized(name), ...localized(description), ...(typeof sku === 'string' ? [sku] : [])].some(value => value.toUpperCase().includes(keyword));
  }));
}
/** Original pure 24-item calculation; the host UI retains full scrolling. */
export function originalPage<T>(items: readonly T[], page: number) { return items.slice(24 * (page - 1), 24 * page); }
export function exactProjectVersion(groups: readonly VariantGroup[], key: VersionKey): Variant {
  const result = groups.flatMap(group => group.versions).find(item => versionToken(item.key) === versionToken(key));
  if (!result) throw new Error('工程所用的精确资源版本尚未供应，未改用其它版本。');
  return result;
}
