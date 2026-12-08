/** Exact fixed resources-v1 shape. Supply and execution capability are separate. */
export type WebMode = 'upload' | 'realtime';
export type PackageKind = 'device' | 'extension';
export interface ObjectRef {
  readonly sha256: string; readonly bytes: number;
  readonly mediaType: 'application/json' | 'application/javascript' | 'image/png' | 'image/jpeg';
  readonly path: string; readonly sourceUrl: string;
}
export interface PackageEntry {
  readonly mode: WebMode; readonly kind: PackageKind; readonly resourceId: string;
  readonly author: string; readonly id: string; readonly version: string;
  readonly compatibilityId: string | null;
  readonly config: ObjectRef | null; readonly main: ObjectRef | null;
  readonly packageTree: null; readonly cover: ObjectRef | null;
  readonly supply: 'descriptor-only' | 'code-pinned'; readonly abiReview: 'unreviewed';
  readonly native: { readonly coreRef: string | null; readonly libraryRefs: readonly string[]; readonly firmware: Readonly<Record<string, string>> };
}
export interface CatalogIndex {
  readonly schemaVersion: 1;
  readonly sources: readonly { readonly mode: WebMode; readonly kind: PackageKind; readonly raw: ObjectRef }[];
  readonly metadata: readonly { readonly mode: WebMode; readonly kind: PackageKind | 'stage_extension'; readonly locale: string; readonly filter: ObjectRef; readonly tags: ObjectRef }[];
  readonly coreIndex: ObjectRef; readonly libraryIndex: ObjectRef; readonly packages: readonly PackageEntry[];
}
export interface RawCatalogEntry {
  readonly author: string; readonly id: string; readonly version: string;
  readonly name?: string | Readonly<Record<string, unknown>>;
  readonly description?: string | Readonly<Record<string, unknown>>;
  readonly sku?: string;
  readonly supportPlatforms?: readonly string[];
  readonly supportDevices?: Readonly<Record<string, string>>;
  readonly supportArch?: readonly string[];
  readonly meta?: { readonly runtimeVersion?: string; readonly [key: string]: unknown };
  readonly boardConfig?: { readonly board?: string; readonly [key: string]: unknown };
  readonly isSupportStage?: boolean; readonly isBuiltinScratch?: boolean;
  readonly [key: string]: unknown;
}
export interface VersionKey { readonly mode: WebMode; readonly kind: PackageKind; readonly resourceId: string }
export interface GroupKey { readonly mode: WebMode; readonly kind: PackageKind; readonly author: string; readonly id: string }
export interface Variant {
  readonly key: VersionKey; readonly group: GroupKey; readonly version: string;
  readonly rawIndex: number; readonly raw: RawCatalogEntry;
  readonly source: PackageEntry | null;
}
export interface VariantGroup { readonly key: GroupKey; readonly versions: readonly Variant[] }
export interface NativeFacts {
  readonly downloaded?: ReadonlySet<string>; readonly builtin?: ReadonlySet<string>;
  readonly supplied?: ReadonlySet<string>; // Deliberately not used as downloaded.
  readonly loaded?: ReadonlySet<string>; readonly loadedGroups?: ReadonlySet<string>;
  readonly pendingDownloads?: ReadonlySet<string>; readonly test?: ReadonlySet<string>;
  readonly favorites?: ReadonlySet<string>;
}
export interface BoardContext { readonly deviceId: string; readonly version: string; readonly config: RawCatalogEntry }
export interface Platform { readonly os: string; readonly arch: string }
export type StatusFilter = 'isOffice' | 'isFavorite' | 'isLoaded' | 'isDownloaded' | 'isSupportCurrentDevice';
export interface TagSelection { readonly checkbox: boolean; readonly values: readonly string[] }
export type TagConfig = Readonly<Record<string, Readonly<Record<string, unknown>>>>;
