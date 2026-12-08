import { chooseCardVersion, supportsBoard, groupToken } from './selector.ts';
import { ImplementationRegistry, packageIdentity } from './implementation-registry.ts';
import type { BoardContext, NativeFacts, VariantGroup } from './types.ts';

export interface WebLibraryCard {
  readonly key: string; readonly resourceId: string; readonly name: string; readonly description: string;
  readonly version: string; readonly mode: 'upload'|'realtime'; readonly kind: 'device'|'extension';
  readonly iconURL: string|null; readonly supported: boolean; readonly disabled: boolean; readonly reason: string;
  readonly source: VariantGroup['versions'][number];
}
const label = (value: unknown, locale: string, fallback: string) => typeof value === 'string' ? value : value && typeof value === 'object' ? String((value as Record<string, unknown>)[locale] ?? (value as Record<string, unknown>)['en'] ?? fallback) : fallback;
/** Existing Library consumes plain text; source metadata is never a React child. */
export function projectLibrary(groups: readonly VariantGroup[], facts: NativeFacts, board: BoardContext|null, registry: ImplementationRegistry, locale: string): readonly WebLibraryCard[] {
  return Object.freeze(groups.map(group => {
    const selected = chooseCardVersion(group, facts, board), source = selected.source;
    const supported = group.key.kind === 'device' || supportsBoard(selected.raw, board, group.key.mode);
    let reason = '';
    if (!source?.config || !source.main) reason = '该精确版本尚未供应完整代码。';
    else {
      try {
        const implementation = registry.resolve(packageIdentity(source));
        if (!implementation.capabilities.definition || (group.key.mode === 'upload' ? !implementation.capabilities.cpp : !implementation.capabilities.realtime)) reason = '该精确包的当前模式实现尚未闭合。';
      } catch (error) { reason = error instanceof Error ? error.message : String(error); }
    }
    if (!reason && !supported) reason = board ? '不支持当前原主控及版本。' : '未选择主控板。';
    return Object.freeze({ key:groupToken(group.key),resourceId:selected.key.resourceId,name:label(selected.raw.name,locale,selected.raw.id),description:label(selected.raw.description,locale,''),version:selected.version,mode:group.key.mode,kind:group.key.kind,
      iconURL:source?.cover?.path??null,supported,disabled:!!reason,reason,source:selected });
  }));
}
