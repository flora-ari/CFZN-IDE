/** Candidate external browser ABI. Not a wire DTO, native bridge, or old desktop SourceContext. */
export type Mode = 'upload' | 'realtime';
export interface PackageIdentity {
  mode: Mode; resourceId: string; mainSha256: string; configSha256: string;
}
export interface Pin { name?: string; value: string; features: readonly string[]; [metadata: string]: unknown }
export type PinFeature = 'ALL' | 'DIGITAL_READ' | 'DIGITAL_WRITE' | 'ANALOG_READ' | 'ANALOG_WRITE' | 'UART_RX' | 'UART_TX' | 'EXT_INTERRUPT';
export interface ParameterValue {
  code: unknown; parType?: string; codeType?: string; checkType?: unknown;
}
export type ParameterMap = Readonly<Record<string, Readonly<ParameterValue>>>;
export interface BlockLike {
  readonly id: string; readonly type: string; readonly disabled?: boolean;
  readonly startHat_?: boolean; readonly category_?: string;
  readonly outputShape_?: number; readonly parentBlock_?: BlockLike | null;
  readonly inputList: readonly {
    name: string; type: number;
    connection?: { check_?: readonly string[] };
    fieldRow: readonly { name?: string; value_?: unknown; text_?: unknown; [metadata: string]: unknown }[];
  }[];
  getInputTargetBlock(name: string): BlockLike | null;
  getNextBlock(): BlockLike | null;
  getFieldValue(name: string): unknown;
  getCommentText(): string | null;
  toString(): string;
}
export type SourceValue = string | number | boolean | [string | number | boolean, number] | undefined | null;
/** Original web Xc-compatible collector. Active methods keep web semantics. */
export interface WebCppCollector {
  readonly ORDER_ATOMIC: number; readonly ORDER_UNARY_POSTFIX: number; readonly ORDER_NONE: number;
  addInclude(id: string, filename?: string): void;
  addInitCode(id: string, code: string): void;
  addObject(id: string, code: string, coverage?: boolean): void;
  addSetup(id: string, code: string, priority?: number, coverage?: boolean): void;
  addDefine(name: string, value: string, coverage?: boolean): void;
  addFunction(fullDefinition: string, coverage?: boolean): void;
  addConst(name: string, type: string, value: string, isArray?: boolean, coverage?: boolean): string;
  addErrorPrompt(message: string): void;
  escapeCharacter(value: unknown, ...sourceArguments: unknown[]): unknown;
  prefixLines(text: string, prefix: string): string;
  getParameter(block: BlockLike): ParameterMap;
  valueToCode(block: BlockLike, order: number): unknown;
  blockToCode(block: BlockLike): SourceValue;
  /** Deprecated by original webpage: these calls must throw, not silently collect. */
  addCode(...args: unknown[]): never;
  addEvent(...args: unknown[]): never;
  addConstant(...args: unknown[]): never;
  addSetupMain(...args: unknown[]): never;
  addSetupMainTop(...args: unknown[]): never;
  addSetupTop(...args: unknown[]): never;
  pushArray(...args: unknown[]): never;
  getArray(...args: unknown[]): never;
}
export type SourceGenerator = (collector: WebCppCollector, block: BlockLike, parameters: ParameterMap) => SourceValue;
export interface RawInfo {
  name?: unknown; id?: unknown; categoryId?: unknown;
  blocks?: readonly unknown[]; menus?: Readonly<Record<string, unknown>>;
  [sourceField: string]: unknown;
}
export interface WebPackageObject {
  getInfo(): RawInfo | readonly RawInfo[];
  setLocale?(locale: string): void;
  getCodePrimitives?(): object;
  getPrimitives?(): object;
  getDevice?(): object;
  dispose?(): void;
}
export interface WebRuntimePorts {
  /** Returns unversioned source device ID; never the selected CCraft host profile ID. */
  getCurrentDeviceId(): string;
  getBoardPinsByType(feature: PinFeature, sourceDevice?: object): readonly Pin[];
  getDevice(): object | null;
  /** Actual version-gated member ports are supplied from the fixed wrapper registry. */
  resolveMember(name: string, packageRuntimeVersion: string): unknown;
}
export interface TrustedModuleFactory {
  readonly identity: PackageIdentity;
  createFreshRealm(): { construct(runtimeWrapper: object, instanceId: string): WebPackageObject; dispose(): void };
}
export interface DefinitionProjection {
  readonly sourceIdentity: PackageIdentity;
  readonly categories: readonly unknown[];
  readonly opcodeMap: readonly { sourceOpcode: string; canonicalOpcode: string; localMethod: string; categoryIndex: number }[];
  readonly diagnostics: readonly { code: string; message: string; sourceOpcode?: string }[];
}
export interface WebPackageHandle {
  readonly identity: PackageIdentity;
  readonly object: WebPackageObject;
  readonly definition: DefinitionProjection;
  /** Must apply original method to the original provider receiver, not to the package object. */
  callGenerator(localMethod: string, collector: WebCppCollector, block: BlockLike, parameters: ParameterMap): SourceValue;
  /** VM args/util/realBlockInfo are forwarded with the original provider receiver. */
  callPrimitive(localMethod: string, args: object, util: object, realBlockInfo: unknown): unknown;
  dispose(): Promise<void>;
}
export interface ExternalWebPackageAdapter {
  construct(factory: TrustedModuleFactory, ports: WebRuntimePorts, instanceId: string, locale: string): WebPackageHandle;
}
