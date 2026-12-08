export type TypeId = 'number' | 'string' | 'boolean' | 'list-string';
export interface TypeRef {
    readonly id: TypeId;
}
export type InitialValue = {
    readonly kind: 'number';
    readonly value: number;
} | {
    readonly kind: 'string';
    readonly value: string;
} | {
    readonly kind: 'boolean';
    readonly value: boolean;
} | {
    readonly kind: 'list';
    readonly items: readonly {
        readonly kind: 'string';
        readonly value: string;
    }[];
};
export interface Snapshot {
    readonly documentId: number;
    readonly editVersion: number;
    readonly pageId: 'page0' | 'page1' | 'page2' | 'project';
    readonly pageEditRevision: number;
    readonly adapterId: string;
    readonly definitionSetSha256: string;
}
export interface Board {
    readonly sourceId: 'arduino' | 'esp32' | 'fireBeetleEsp32E';
    readonly profileId: 'uno-avr' | 'esp32-4mb-dio' | 'firebeetle-esp32e-4mb';
    readonly registryVersion: 'mindplus-app585-c3-v1';
}
export interface Scope {
    readonly id: string;
    readonly parentId: string | null;
    readonly ownerTargetId: string | null;
}
export interface SymbolRecord {
    readonly key: string;
    readonly scopeId: string;
    readonly sourceVariableId: string;
    readonly sourceTable: 'variables' | 'strings' | 'mcvariables' | 'lists' | 'derived';
    readonly displayName: string;
    readonly type: TypeRef;
    readonly initialValue: InitialValue | null;
}
export interface Field {
    readonly value: string | number | boolean;
    readonly sourceType: string | null;
}
export interface Input {
    readonly valueId: string | null;
    readonly shadowId: string | null;
    readonly kind: 'value' | 'statement';
    readonly expectedTypeIds: readonly TypeId[];
}
export interface Node {
    readonly id: string;
    readonly sourceOpcode: string;
    readonly reviewedRuleId: string;
    readonly fields: Readonly<Record<string, Field>>;
    readonly inputs: Readonly<Record<string, Input>>;
    readonly nextId: string | null;
    readonly scopeId: string;
    readonly symbolKey?: string;
    readonly procedureKey?: string;
}
export interface Procedure {
    readonly key: string;
    readonly scopeId: string;
    readonly displayName: string;
    readonly sourceProcCode: string;
    readonly arguments: readonly {
        readonly symbolKey: string;
        readonly type: TypeRef;
    }[];
    readonly returnType: null;
    readonly bodyId: string | null;
}
export interface Root {
    readonly nodeId: string;
    readonly phase: 'declaration' | 'setup' | 'loop' | 'procedure';
    readonly order: number;
}
export interface PackageProvenance {
    readonly sourceId: string;
    readonly version: string | null;
    readonly sourceSha256: string | null;
    readonly reviewedRegistryId: string;
}
export interface ProgramIR {
    readonly schemaVersion: 1;
    readonly source: Snapshot;
    readonly board: Board;
    readonly scopes: readonly Scope[];
    readonly symbols: readonly SymbolRecord[];
    readonly nodes: Readonly<Record<string, Node>>;
    readonly procedures: readonly Procedure[];
    readonly roots: readonly Root[];
    readonly packages: readonly PackageProvenance[];
}
export interface Diagnostic {
    severity: 'error' | 'warning';
    code: string;
    message: string;
    nodeId?: string;
    symbolKey?: string;
    sourceOpcode?: string;
    dependencyId?: string;
}
export interface File {
    path: string;
    language: 'cpp' | 'header';
    content: string;
    sizeBytes: number;
    sha256: string;
}
export interface Dependency {
    id: string;
    version: string | null;
    sourceSha256: string | null;
    resolution: 'unresolved';
    requiredBy: string[];
}
export interface NodeSpan {
    nodeId: string;
    sourceOpcode: string;
    path: string;
    startUtf16: number;
    endUtf16: number;
    lineStart: number;
    lineEnd: number;
    exact: boolean;
}
export interface ProgramSuccess {
    ok: true;
    schemaVersion: 1;
    source: Snapshot;
    board: Board;
    namingRule: 'ccraft-symbol-id-naming-v1';
    entryPoint: 'sketch.ino';
    files: File[];
    dependencies: Dependency[];
    diagnostics: Diagnostic[];
    nodeSpans: NodeSpan[];
    symbols: {
        symbolKey: string;
        scopeId: string;
        displayName: string;
        typeId: TypeId;
        cppName: string;
    }[];
    procedures: {
        procedureKey: string;
        displayName: string;
        cppName: string;
    }[];
}
export interface ProgramFailure {
    ok: false;
    schemaVersion: 1;
    files: [
    ];
    dependencies: Dependency[];
    diagnostics: Diagnostic[];
    nodeSpans: [
    ];
}
export type ProgramResult = ProgramSuccess | ProgramFailure;
export interface Parameter {
    code: string | number | boolean;
    parType?: string;
    codeType?: string;
    checkType?: string[];
}
export interface EmitterContext {
    addCode(value: string | number | [
        string | number | boolean,
        number
    ]): void;
    addInclude(id: string, code: string, coverage?: boolean): boolean;
    addSetupMainTop(id: string, code: string, coverage?: boolean): boolean;
    addFile(path: string, language: 'cpp' | 'header', content: string): void;
    requireDependency(id: string, version?: string | null, sourceSha256?: string | null, reason?: string): void;
    [key: string]: unknown;
}
export interface TrustedEmitter {
    readonly opcode: string;
    readonly kind: 'value' | 'statement' | 'declaration';
    readonly type?: TypeId;
    readonly inputs: Readonly<Record<string, {
        kind: 'value' | 'statement';
        types: readonly TypeId[];
        default: null | 'empty' | 'false';
    }>>;
    readonly fields: Readonly<Record<string, {
        type?: 'number' | 'string' | 'boolean';
        values?: readonly (string | number | boolean)[];
    }>>;
    readonly dependencies?: readonly {
        id: string;
        version?: string | null;
        sourceSha256?: string | null;
    }[];
    readonly emit: (context: EmitterContext, block: unknown, parameters: Record<string, Parameter>, node: Node) => void;
}
export type BudgetName = 'inputBytes' | 'nodes' | 'symbols' | 'scopes' | 'procedures' | 'depth' | 'visits' | 'entryBytes' | 'outputBytes';
export interface Options {
    readonly emitters?: readonly TrustedEmitter[];
    readonly limits?: Partial<Record<BudgetName, number>>;
}
export const TYPES: Readonly<Record<TypeId, string>>;
export const BOARDS: Readonly<Record<Board['sourceId'], {
    board: string;
    series: string | null;
    profileId: Board['profileId'];
}>>;
export const BOARD_REGISTRY_VERSION: 'mindplus-app585-c3-v1';
export const NAMING_RULE: 'ccraft-symbol-id-naming-v1';
export const LIMITS: Readonly<Record<BudgetName, number>>;
export class Sections {
    includes: Map<string, string>;
    setupTop: Map<string, string>;
    files: Map<string, {
        path: string;
        language: 'cpp' | 'header';
        content: string;
    }>;
    addInclude(id: string, code: string, coverage?: boolean): boolean;
    addSetupMainTop(id: string, code: string, coverage?: boolean): boolean;
    addFile(path: string, language: 'cpp' | 'header', content: string): void;
    includeCode(): string;
}
/** Success denotes generated preview only. Dependencies still require controlled native resolution. */
export function generateProgram(ir: unknown, options?: Options): Promise<ProgramResult>;
