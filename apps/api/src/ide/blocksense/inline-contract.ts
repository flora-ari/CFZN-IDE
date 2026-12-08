/** Approved v3 text FIM protocol. Framework independent; no provider configuration on the wire. */
import type { ProjectBinding, Snapshot } from './completion.js';
export type { ProjectBinding, Snapshot } from './completion.js';
export interface InlineDocument {
  uri: string; languageId: 'cpp'; modelEpoch: number; modelVersion: number;
  text: string; sourceHash: string;
  cursor: { line: number; character: number; offset: number };
}
export interface RelatedSnippet {
  uri: string; languageId: 'cpp'; version: number; startLine: number; text: string; contentHash: string;
}
export interface InlineContext {
  kind: 'text'; editorMode: 'upload'; codeMode: 'manual'; boardId: string | null;
  resourceFingerprint: string; document: InlineDocument; relatedSnippets: RelatedSnippet[];
}
/** Fixed server profiles; clients cannot choose arbitrary output budgets. */
export const INLINE_PROFILE_LIMITS = {
  interactive: { targetLines: 6, maxLines: 8, maxUnits: 2048, maxBytes: 4096 },
  idle: { targetLines: 10, maxLines: 12, maxUnits: 4096, maxBytes: 8192 },
} as const;
export const INLINE_IDLE_DELAY_MS = 10000;
export type InlineTrigger =
  | { kind: 'input'; source: 'typing' | 'paste' | 'composition-end'; inputRevision: number }
  | { kind: 'idle'; inputRevision: number; previousRequestId: string; previousCandidateId: string };
export interface InlineRequest {
  schemaVersion: '3'; requestId: string; project: ProjectBinding; snapshot: Snapshot;
  trigger: InlineTrigger;
  presentation: { viewSeq: number };
  context: InlineContext;
}
export interface InlineCandidate {
  id: string; text: string; range: { startOffset: number; endOffset: number };
  sourceHash: string; modelEpoch: number; modelVersion: number; source: 'llm';
}
export interface InlineCache { key: string; hit: boolean; restored: boolean; expiresAt: number }
export type InlineDoneReason = 'complete' | 'empty' | 'cancelled' | 'timeout' | 'suppressed';
export interface InlineMetrics {
  gatewayToFirstContentMs?: number | null; gatewayToCandidateMs?: number | null;
  providerFirstContentMs?: number | null;
}
export type InlineEvent =
  | { event: 'meta'; data: { schemaVersion: '3'; requestId: string; snapshot: Snapshot; status: 'accepted' } }
  | { event: 'delta'; data: { requestId: string; snapshot: Snapshot; sequence: number; text: string } }
  | { event: 'candidate'; data: { requestId: string; snapshot: Snapshot; candidate: InlineCandidate; cache: InlineCache } }
  | { event: 'done'; data: { requestId: string; reason: InlineDoneReason; metrics: InlineMetrics } }
  | { event: 'error'; data: { requestId: string; error: { code: string; message: string } } };
export type InlineCancelReason = 'input-replaced' | 'cursor-changed' | 'blur' | 'mode-changed' |
  'project-changed' | 'hidden' | 'dismissed' | 'disposed';
export interface InlineCancel {
  schemaVersion: '3'; requestId: string; project: ProjectBinding; editorInstanceId: string;
  viewSeq: number; cacheKey: string | null; reason: InlineCancelReason;
}
export interface InlineCapabilities { schemaVersion: '3'; textEngine: 'fim-v3' | 'legacy-v2' | 'disabled' }
