export type Family = 'control' | 'operator' | 'data' | 'procedures';
export type Code = string | number | boolean;
export interface Parameter { code: Code; parType?: string; codeType?: string; checkType?: readonly string[] }
export type Parameters = Record<string, Parameter>;
export type CodeResult = string | [Code, number];
/** The low-level core reads the original Blockly-shaped surface; this is not a project IR parser. */
export interface BlockSurface {
  type?: string; category_?: string; procCode_?: string; displayNames_?: string[];
  inputList?: unknown[]; outputConnection?: { dfCheck_?: string[] };
  getField?(name: string): { text_: string };
  getFieldValue?(name: string): unknown;
  getInputTargetBlock?(name: string): BlockSurface | null;
  getNextBlock?(): BlockSurface | null;
  [key: string]: unknown;
}
export interface GeneratorContext {
  addCode?(value: CodeResult): void;
  addInclude?(id: string, code: string): void;
  addSetupMainTop?(id: string, code: string): void;
  addVariable?(id: string, name: string, kind: string): string;
  transTextForVar?(name: string): string;
  getBoardSeries?(board: string): string;
  formatCodeInBraces?(source: string): string;
  getUserCustomFunction?(id: string): any;
  addUserCustomFunction?(info: any, header: unknown, replace?: boolean): void;
  board?: string; currentHeader?: unknown;
  [key: string]: unknown;
}
export type CoreMethod = (this: GeneratorContext, block: BlockSurface, parameters: Parameters) => unknown;
export type CoreClass = { new(): Record<string, CoreMethod>; prototype: Record<string, CoreMethod>; [key: string]: any };
/** Raw classes preserve source bodies; call assertCoreContext first, or use invokeCore. */
export const Control: CoreClass;
export const Operator: CoreClass;
export const Data: CoreClass;
export const Procedures: CoreClass;
export const families: Readonly<Record<Family, CoreClass>>;
export const methodCatalog: Readonly<Record<Family, { className: string; instance: Record<string, { methods: readonly string[]; properties: readonly string[] }>; static: Record<string, { methods: readonly string[]; properties: readonly string[] }> }>>;
export class CoreContextError extends Error { constructor(family: Family, method: string, missing: string[]); code: 'MINDPLUS_CORE_CONTEXT_MISSING'; family: Family; method: string; missing: readonly string[] }
export function assertCoreContext(family: Family, method: string, context: GeneratorContext): void;
export function invokeCore(family: Family, method: string, context: GeneratorContext, block: BlockSurface, parameters: Parameters): unknown;
