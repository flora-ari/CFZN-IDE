/** Internal IDE-only planning values. Never provider XML or a new server API. */
export type NativeCodeStatement =
  | { kind: 'pin-mode'; pin: string; mode: string }
  | { kind: 'digital-write'; pin: string; level: 'HIGH' | 'LOW' }
  | { kind: 'delay'; milliseconds: number };
export interface StatementFact { id: string; statement: NativeCodeStatement | null }
export interface ArduinoRootFact {
  id: string;
  setup: StatementFact[];
  loop: { id: string; statements: StatementFact[] } | null;
  /** Multiple/nested loop roots or a native structure not represented by these sequences. */
  ambiguous: boolean;
}
export interface NativeCodeCapabilities {
  startup: boolean;
  loop: boolean;
  delay: boolean;
  pinModes: { pin: string; modes: string[] }[];
  outputPins: string[];
  digitalLevels: boolean;
}
export interface AcceptedCodeInput {
  before: string;
  after: string;
  offset: number;
  insertion: string;
  /** Facts are scoped to the captured target/workspace, not the full VM runtime. */
  roots: ArduinoRootFact[];
  capabilities: NativeCodeCapabilities;
}
export type CodeBlockOperation =
  | { kind: 'ensure-start' }
  | { kind: 'ensure-loop' }
  | { kind: 'insert'; scope: 'setup' | 'loop'; beforeId: string | null; statement: NativeCodeStatement };
export interface UnmappedCode {
  start: number; end: number;
  reason: 'unsupported-code' | 'conditional-code' | 'unsupported-capability' | 'existing-structure-conflict';
}
export interface CodeBlockPlan {
  status: 'ready' | 'partial' | 'unsupported' | 'invalid' | 'ambiguous';
  rootId: string | null;
  operations: CodeBlockOperation[];
  unmapped: UnmappedCode[];
}
export interface AcceptedCodeEdit { before: string; after: string; offset: number; insertion: string }
/** The adapter validates native instances/templates before performing the text edit. */
export interface PreparedCodeSync<Plan = CodeBlockPlan> {
  readonly plan: Plan;
  /** No graph mutation. Recheck immediately before committing either editor. */
  valid(): boolean;
  /** Synchronous only: apply native block changes and associate the already-applied native text edit. */
  commit(editor: any, beforeAlternativeVersion: number, afterAlternativeVersion: number): void;
  /** Compensate only objects/changes owned by this transaction on failure. */
  rollback(): void;
}
export interface AcceptedCodeSyncPort<Plan = CodeBlockPlan> {
  prepare(edit: AcceptedCodeEdit): PreparedCodeSync<Plan>;
  dispose(): void;
}
