export type Mode = 'upload' | 'realtime';
export interface PackageIdentity { mode: Mode; resourceId: string; mainSha256: string; configSha256: string }
export interface Pin { value: string; features: readonly string[]; [metadata: string]: unknown }
export interface ParameterValue { code: unknown; parType?: string; codeType?: string; checkType?: unknown }
export type ParameterMap = Readonly<Record<string, Readonly<ParameterValue>>>;
export interface BlockLike {
  readonly id: string; readonly type: string; readonly disabled?: boolean; readonly startHat_?: boolean;
  readonly category_?: string | null; readonly outputShape_?: number; readonly parentBlock_?: BlockLike | null;
  readonly outputConnection?: { dfCheck_?: unknown };
  /** Source INPUT_VALUE entries require a real connection object, even when check_ is null. */
  readonly inputList: readonly { name: string; type: number; connection?: { check_?: readonly string[] | null }; fieldRow: readonly { name?: string; value_?: unknown; text_?: unknown; [key: string]: unknown }[] }[];
  getInputTargetBlock(name: string): BlockLike | null; getNextBlock(): BlockLike | null;
  getFieldValue(name: string): unknown; getField(name: string): { text_: string; [key: string]: unknown } | undefined;
  getCommentText(): string | null; toString(): string;
}
export type SourceValue = string | number | boolean | [string | number | boolean, number] | undefined | null;
export interface WebRuntimePorts {
  getCurrentDeviceId(): string; getDevice(): object | null;
  getBoardPinsByType(feature: string, sourceDevice?: object): readonly Pin[];
  /** Functions returned here must already retain their actual host receiver and phase/operation checks. */
  resolveMember(name: string, packageRuntimeVersion: string): unknown;
  setMember?(name: string, value: unknown, packageRuntimeVersion: string): void;
}
export interface RawInfo { blocks?: readonly unknown[]; menus?: Readonly<Record<string, unknown>>; [key: string]: unknown }
export interface PackageObject {
  getInfo(): RawInfo | readonly RawInfo[]; setLocale?(locale: string): void;
  getCodePrimitives?(): object; getPrimitives?(): object; getDevice?(): object; dispose?(): void | Promise<void>;
}
export interface TrustedFactory {
  readonly identity: PackageIdentity; readonly config: Readonly<Record<string, unknown>>;
  createFreshRealm(): { construct(runtime: object, instanceId: string): PackageObject; dispose(): void };
}
export interface DefinitionProjection {
  readonly sourceIdentity: PackageIdentity;
  readonly rawCategories: readonly RawInfo[];
  /** Original category IDs are preserved; frontend owns projection and actual registration. */
  readonly categories: readonly RawInfo[];
  /** Empty in this package. Only the frontend supplies authoritative registered opcode mappings. */
  readonly opcodeMap: readonly { sourceOpcode: string; canonicalOpcode: string; localMethod: string; categoryIndex: number }[];
  readonly diagnostics: readonly { code: string; message: string }[];
}
export interface PackageHandle {
  readonly identity: PackageIdentity; readonly object: PackageObject; readonly definition: DefinitionProjection;
  callGenerator(name: string, collector: WebCppContext, block: BlockLike, parameters: ParameterMap): SourceValue;
  callPrimitive(name: string, args: object, util: object, realBlockInfo: unknown): unknown;
  dispose(): Promise<void>;
}
export interface WebCppContext {
  readonly ORDER_ATOMIC: number; readonly ORDER_UNARY_POSTFIX: number; readonly ORDER_ADDITIVE: number; readonly ORDER_NONE: number;
  init(label: string): void; deInit(): void; finish(): string;
  workspaceToCode(workspace: { getTopBlocks(ordered: boolean): readonly BlockLike[] }, label: string): string;
  blockToCode(block: BlockLike | null): SourceValue; valueToCode(block: BlockLike, order: number): unknown;
  getParameter(block: BlockLike): ParameterMap;
  addInclude(id: string, filename?: string): void; addInitCode(id: string, code: string): void;
  addObject(id: string, code: string, coverage?: boolean): void;
  addSetup(id: string, code: string, priority?: number, coverage?: boolean): void;
  addDefine(name: string, value: string, coverage?: boolean): void;
  addFunction(fullDefinition: string, coverage?: boolean): void;
  addConst(name: string, type: string, value: string, isArray?: boolean, coverage?: boolean): string;
  addErrorPrompt(message: string): void;
  escapeCharacter(value: string, from: readonly string[], to: readonly string[]): string;
  prefixLines(text: string, prefix: string): string; transTextForVar(text: string): string;
  addCode(...args: unknown[]): never; addEvent(...args: unknown[]): never;
  addConstant(...args: unknown[]): never; addSetupMain(...args: unknown[]): never;
  addSetupMainTop(...args: unknown[]): never; addSetupTop(...args: unknown[]): never;
  pushArray(...args: unknown[]): never; getArray(...args: unknown[]): never;
}
export class WebAbiError extends Error { code: string }
export class GeneratorBase { constructor(name: string); name_: string; RESERVED_WORDS_: string; addReservedWords(words: string): void }
export function defaultFormatMessage(descriptor: unknown, values?: Record<string, unknown>): string;
export const implementationTable: readonly { readonly identity: PackageIdentity; readonly transformVersion: string; readonly status: string; readonly diagnostics: readonly unknown[] }[];
export function getTrustedFactory(identity: PackageIdentity): Promise<TrustedFactory>;
export function createRuntimeWrapper(ports: WebRuntimePorts, version?: string): object;
export function boardPinsByType(mode: Mode, feature: string, device?: { getPins(): readonly Pin[] }): readonly Pin[];
export function constructPackage(factory: TrustedFactory, ports: WebRuntimePorts, instanceId?: string, locale?: string): PackageHandle;
export function createWebCppContext(options: {
  runtime: { getCodeOpcodeFunction(type: string): unknown; deviceManager: { getDeviceExtensionObj(): PackageObject | null }; [key: string]: unknown };
  Blockly?: { Generator: new (name: string) => object; INPUT_VALUE: number };
  formatMessage?: (descriptor: unknown, values?: object) => string;
  defineMessages?: (messages: unknown) => unknown; name?: string;
}): WebCppContext;
export function generateWorkspace(context: WebCppContext, workspace: { getTopBlocks(ordered: boolean): readonly BlockLike[] }, label: string, limits?: { maxSteps?: number; maxOutputBytes?: number }): { ok: boolean; text: string; diagnostics: { code: string; message: string }[]; steps: number };
