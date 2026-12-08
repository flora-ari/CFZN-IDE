export interface Snapshot {
    readonly documentId: number;
    readonly editVersion: number;
    readonly pageId: 'page0' | 'page1' | 'page2' | 'project';
    readonly pageEditRevision: number;
    readonly [key: string]: unknown;
}
export type Namespace = {
    readonly kind: 'builtin';
} | {
    readonly kind: 'third-party';
    readonly author: string;
    readonly extensionId: string;
};
export interface Options {
    snapshot: Snapshot;
    sourceBoard: string;
    namespace?: Namespace;
    hostProfileId?: string | null;
    limits?: {
        entryBytes?: number;
        outputBytes?: number;
        intermediateBytes?: number;
    };
}
export interface Header {
    readonly id: string;
    readonly kind: 'main' | 'event' | 'custom' | 'thread';
}
export interface NodeIdentity {
    nodeId: string;
    sourceOpcode?: string;
}
export interface SectionResult {
    readonly ok: boolean;
    readonly snapshot?: Snapshot;
    readonly sourceBoard?: string;
    readonly hostProfileId?: string | null;
    readonly sections: readonly {
        readonly kind: string;
        readonly text: string;
    }[];
    readonly text: string;
    readonly fragments: readonly {
        readonly nodeId: string;
        readonly startUtf16: number;
        readonly endUtf16: number;
        readonly exact: boolean;
    }[];
    readonly dependencies: readonly {
        readonly header: string;
        readonly resolution: 'unresolved';
    }[];
    readonly diagnostics: readonly {
        readonly code: string;
        readonly message: string;
        readonly nodeId?: string;
    }[];
}
export const CODE_KEY_VERSION: 'ccraft-code-key-v1';
export const SOURCE_BOARDS: readonly string[];
export class SourceContextError extends Error {
    code: string;
    node?: NodeIdentity;
}
export class SourceContext {
    constructor(options: Options);
    readonly snapshot: Snapshot;
    readonly sourceBoard: string;
    readonly hostProfileId: string | null;
    enterHeader(header: Header): object;
    leaveHeader(handle: object): void;
    beginNode(node: NodeIdentity): void;
    readCode(): null | string | [
        unknown,
        number
    ];
    appendCurrentCode(phase: 'setup' | 'loop' | 'body'): void;
    callModule(registryId: string, method: string, block: unknown, parameters: unknown, node: NodeIdentity): {
        returnValue: unknown;
        code: unknown;
    };
    addCode(code: string | number | [
        unknown,
        number
    ]): void;
    getCodeId(id: string | number): string;
    addInclude(id: string, code: string, coverage?: boolean): boolean;
    addObject(id: string, type: string, code: string, coverage?: boolean): boolean;
    addSetup(id: string, code: string, coverage?: boolean): boolean;
    addSetupTop(id: string, code: string, coverage?: boolean): boolean;
    addSetupMain(id: string, code: string, coverage?: boolean): boolean;
    addSetupMainTop(id: string, code: string, coverage?: boolean): boolean;
    addConstant(id: string, code: string, coverage?: boolean): boolean;
    addFunction(id: string, type: string, name: string, args: string, code: object, coverage?: boolean): boolean;
    addEvent(id: string, type: string, name: string, args: string, coverage?: boolean): boolean;
    pushArray(id: string, name: string, item: unknown, length: number, repeat?: boolean, coverage?: boolean): void;
    getArray(id: string, lineFeeds?: boolean): {
        code: string;
        name: string;
        item: unknown[];
        length: number;
    };
    getPin(pin: unknown): unknown;
    getBoardName(board: string): string;
    getBoardSeries(board: string): string | null;
    finishSections(): SectionResult;
    [key: string]: any;
}
export function createSourceContext(options: Options): SourceContext;
