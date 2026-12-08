import type { ProgramIR, Snapshot, Diagnostic, TypeId, Board, TrustedEmitter } from '../../../../../packages/mindplus-codegen/program/index.d.ts';
import type { VariableType, DocumentPackage } from '../../mindplus-document/types.ts';
export type { ProgramIR, Snapshot, Diagnostic, TypeId, Board, TrustedEmitter };
export type Json = Record<string, any>;
export interface NodeLocation { targetIndex:number; blockId:string; opcode:string; input?:string }
export interface GraphCapture {
  source:Snapshot; project:Json; variableTypes:VariableType[];
  packages:DocumentPackage[]; sourcePackageIds:string[]; profileId:string;
}
export type GraphResult = {ok:true;ir:ProgramIR;locations:Record<string,NodeLocation>;ignored:NodeLocation[]}
  | {ok:false;diagnostics:Diagnostic[];locations:Record<string,NodeLocation>};
export interface Rule {
  kind:'value'|'statement'|'declaration'; type?:string; symbolKind?:string; symbolField?:string;
  inputs:Record<string,{kind:'value'|'statement';types:TypeId[];default?:null|string}>;
  fields:Record<string,{type?:string;values?:readonly (string|number|boolean)[]}>;
}
export class GraphError extends Error {
  diagnostic:Diagnostic;
  constructor(code:string,message:string,nodeId?:string,sourceOpcode?:string,symbolKey?:string) {
    super(message);this.diagnostic={severity:'error',code,message,...(nodeId?{nodeId}:{}),...(sourceOpcode?{sourceOpcode}:{}),...(symbolKey?{symbolKey}:{})};
  }
}
export async function stableId(kind:string,value:unknown) {
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(value)));
  return kind+':'+Array.from(new Uint8Array(hash),value=>value.toString(16).padStart(2,'0')).join('');
}
