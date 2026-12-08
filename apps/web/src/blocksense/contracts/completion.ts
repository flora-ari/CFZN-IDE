/** BlockSense v2: framework-independent wire contract. */
export type ProjectBinding = { kind: 'cloud'; id: string; baseRevision: number } | { kind: 'draft' };
export interface Snapshot {
  editorInstanceId: string;
  documentId: number;
  editVersion: number;
  contextEpoch: number;
  contextHash: string;
}
export interface ContextBase {
  editorMode: 'programming' | 'upload';
  codeMode: 'generated' | 'manual';
  locale: string;
  boardId: string | null;
}
export interface BlockTemplate {
  id: string;
  type: string;
  label: string;
  category: string;
  shape: 'hat' | 'statement' | 'reporter' | 'boolean';
}
export interface BlockNode {
  id: string;
  type: string;
  parentId: string | null;
  nextId: string | null;
  label: string;
  fields: { name: string; value: string }[];
  inputs: { name: string; blockId: string | null; shadowId: string | null }[];
  mutationHash: string | null;
}
export interface BlockContext extends ContextBase {
  kind: 'blocks';
  targetId: string;
  selectedBlockId: string | null;
  blocks: BlockNode[];
  templates: BlockTemplate[];
  truncated: boolean;
  anchor: { blockId: string; kind: 'next' };
}
export interface TextContext extends ContextBase {
  kind: 'text';
  editorMode: 'upload';
  codeMode: 'manual';
  language: 'cpp';
  prefix: string;
  suffix: string;
  cursorOffset: number;
  sourceHash: string;
}
export type CompletionContext = BlockContext | TextContext;
export interface CompletionRequest {
  schemaVersion: '2';
  requestId: string;
  project: ProjectBinding;
  snapshot: Snapshot;
  context: CompletionContext;
  cache: { codeHash: string; viewSeq: number };
}
export type CompletionAction =
  | { kind: 'insertBlock'; templateId: string }
  | { kind: 'insertText'; text: string; cursorOffset: number; sourceHash: string };
export interface Candidate {
  id: string;
  label: string;
  detail: string;
  source: 'rules' | 'llm';
  evidenceIds: string[];
  action: CompletionAction;
}
export type DegradedReason = 'MODEL_NOT_CONFIGURED' | 'PROVIDER_TIMEOUT' | 'PROVIDER_UNAVAILABLE' |
  'INVALID_MODEL_OUTPUT' | 'UNSUPPORTED_CONTEXT' | 'CACHE_UNAVAILABLE' | 'BUDGET_EXCEEDED' | 'GENERATION_UNCERTAIN';
export interface CompletionResponse {
  schemaVersion: '2';
  requestId: string;
  snapshot: Snapshot;
  provenance: {
    source: 'rules' | 'llm' | 'mixed' | 'none';
    degraded: boolean;
    reason: DegradedReason | null;
    model: string | null;
  };
  candidates: Candidate[];
  cache: {
    key: string | null;
    disposition: 'hit' | 'generated' | 'pending' | 'rules' | 'miss';
    expiresAt: number | null;
  };
}
export interface PresentationStateRequest {
  schemaVersion: '2';
  project: ProjectBinding;
  editorInstanceId: string;
  viewSeq: number;
  codeHash: string;
  cacheKey: string;
  event: 'hide' | 'invalidate';
}
export interface PresentationStateResponse {
  schemaVersion: '2';
  state: 'soft_deleted' | 'stale' | 'ignored';
}
export interface CompletionError { error: { code: string; message: string } }
