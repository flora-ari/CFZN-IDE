// Proposal only. Not implemented or accepted by the frozen program component.
import type { Snapshot, Namespace, Header, NodeIdentity, SectionResult, SourceContext } from './index.js';
export interface TrustedFragment {
    readonly text: string;
    readonly nodeIds: readonly string[];
}
export interface TypedDeclaration {
    readonly symbolKey: string;
    readonly scopeId: string;
    readonly cppName: string;
    readonly typeId: 'number' | 'string' | 'boolean' | 'list-string';
    readonly initial: TrustedFragment | null;
    readonly headerId: string | null;
}
export interface TypedProcedure {
    readonly procedureKey: string;
    readonly headerId: string;
    readonly cppName: string;
    readonly arguments: readonly {
        readonly symbolKey: string;
        readonly cppName: string;
        readonly typeId: 'number' | 'string' | 'boolean';
    }[];
    readonly returnType: null;
}
export interface RootHeader extends Header {
    readonly phase: 'setup' | 'loop' | 'body';
    readonly nodeId: string;
    readonly scopeId: string;
    readonly procedureKey?: string;
}
export interface SourceSectionSinkDraft extends Pick<SourceContext, 'addInclude' | 'addObject' | 'addSetup' | 'addSetupTop' | 'addSetupMain' | 'addSetupMainTop' | 'addConstant' | 'addFunction' | 'addEvent' | 'pushArray' | 'getArray' | 'getPin' | 'getBoardSeries' | 'getBoardName'> {
    readonly owner: 'source-context-v1';
    registerTypedDeclaration(declaration: TypedDeclaration): void;
    registerTypedProcedure(procedure: TypedProcedure): void;
    enterRoot(root: RootHeader): object;
    leaveRoot(handle: object): void;
    beginNode(node: NodeIdentity, namespace: Namespace): void;
    emitStatement(phase: 'setup' | 'loop' | 'body', fragment: TrustedFragment): void;
    /** No implicit use of a method return value as emitted code. */
    readNodeChannel(): null | string | readonly [
        unknown,
        number
    ];
    finishSections(): SectionResult;
}
export interface SourceSinkFactoryDraft {
    (options: {
        snapshot: Snapshot;
        sourceBoard: string;
        hostProfileId: string | null;
        limits: Readonly<Record<string, number>>;
    }): SourceSectionSinkDraft;
}
