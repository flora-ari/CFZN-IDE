export * from './types.shared.ts';
export type { Source as DocumentSource, Mode as DocumentMode, Canonical as CanonicalPage, Page as DocumentPage, Package as DocumentPackage } from './types.shared.ts';
import type { PageId, Mode } from './types.shared.ts';
export interface DocumentSummary {
  schemaVersion: 1; activePageId: PageId;
  pages: { id: PageId; mode: Mode['kind']; editorKind: Mode['editorKind']; state: 'raw-only'|'canonical' }[];
}
export const DOCUMENT_ENTRY = 'cfzn/mindplus/document.json';
export const documentLimits = {
  manifest: 5 * 1024 * 1024, sourceProject: 5 * 1024 * 1024, sourceConfig: 1024 * 1024,
  canonicalProject: 5 * 1024 * 1024, editor: 6 * 1024 * 1024 + 4096, metadata: 48 * 1024 * 1024,
  records: 10000, entries: 20000, packages: 1024,
} as const;
