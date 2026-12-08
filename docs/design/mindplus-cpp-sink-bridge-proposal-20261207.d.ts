// Proposal only: neither frozen program.Options nor context.SourceContext implements this yet.
import type { Snapshot, Board, BudgetName, TypeId, Node, EmitterContext } from '../../packages/mindplus-codegen/program/index.js';
import type { SourceContext, SectionResult } from '../../packages/mindplus-codegen/context/index.js';

export interface Fragment {
  readonly text: string;
  readonly spans: readonly {
    nodeId: string; sourceOpcode: string;
    startUtf16: number; endUtf16: number; exact: boolean;
  }[];
}
export interface TypedDeclaration {
  readonly symbolKey: string;
  readonly scopeId: string;
  readonly cppName: string;
  readonly typeId: TypeId;
  readonly placement: { kind: 'global' } | { kind: 'local'; rootId: string };
  readonly initial: Fragment | null;
}
export interface TypedProcedure {
  readonly procedureKey: string;
  readonly rootId: string;
  readonly cppName: string;
  readonly arguments: readonly {
    symbolKey: string; cppName: string; typeId: 'number' | 'string' | 'boolean';
  }[];
  readonly returnType: null;
}
export interface RootIdentity {
  readonly id: string;
  readonly nodeId: string;
  readonly scopeId: string;
  readonly phase: 'setup' | 'loop' | 'procedure';
  readonly procedureKey: string | null;
}
// An opaque stack token: runtime must also check owner, LIFO and consumed state.
declare const tokenBrand: unique symbol;
export interface Token { readonly [tokenBrand]: true; }
export interface SourceSectionSink extends Pick<SourceContext,
  'addCode' | 'readCode' | 'addInclude' | 'addObject' | 'addSetup' |
  'addSetupTop' | 'addSetupMain' | 'addSetupMainTop' | 'addConstant' |
  'addFunction' | 'pushArray' | 'getArray' | 'getPin' | 'getBoardSeries' |
  'getBoardName' | 'callModule'> {
  readonly owner: 'source-context-v1';
  registerTypedDeclaration(declaration: TypedDeclaration): void;
  registerTypedProcedure(procedure: TypedProcedure): void;
  enterRoot(root: RootIdentity): Token;
  leaveRoot(token: Token): void;
  // Saves the previous node and code channel; starts an empty channel.
  enterNode(node: Pick<Node, 'id' | 'sourceOpcode'>): Token;
  // Restores the previous node/channel even when an emitter throws.
  leaveNode(token: Token): void;
  // Statements are committed only by the walker, never by raw return fallback.
  emitStatement(rootId: string, fragment: Fragment): void;
  // All sections and the whole sketch are composed by this one owner.
  finishSections(): SectionResult;
}
export interface SectionSinkFactory {
  readonly owner: 'source-context-v1';
  create(input: {
    readonly snapshot: Snapshot;
    readonly board: Board;
    readonly normalizedSourceBoard: string;
    readonly limits: Readonly<Record<BudgetName, number>>;
  }): SourceSectionSink;
}
// Add this one optional field to the existing program.Options after approval.
export interface OptionsAddition { readonly sectionSinkFactory?: SectionSinkFactory; }
// Trusted emitter receives a C3 facade, not the collector's private tables.
export interface SourceEmitterContext extends EmitterContext {
  readonly sectionOwner: 'source-context-v1';
  callModule: SourceSectionSink['callModule'];
}
