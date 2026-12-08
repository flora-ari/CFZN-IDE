import type { BlockLike, WebCppContext as WebCppCollector, SourceValue, ParameterMap } from '../../../../../packages/mindplus-web-abi/index.d.ts';
import type { GenerationOwner } from './implementation-registry.ts';
import type { NativeBlockBinding } from './definition-projection.ts';

export interface WebGeneratorBinding {
  readonly block: NativeBlockBinding;
  readonly generate: (collector: WebCppCollector, block: BlockLike, parameters: ParameterMap) => SourceValue;
}
export interface WebShadowBinding {nativeType:string;sourceType:string;nativeFieldName:string;sourceFieldName:string}
/** Exact scalar handlers present in the fixed webpage Xc shadow table. */
export const reviewedScalarShadows=new Set(['text','math_number','math_whole_number','math_positive_number','math_integer','math_angle','math_slider','piano','colour_picker','colour_palette']);
/** Reads the actual workspace. No synthetic replacement graph or duplicated evaluation. */
export function sourceWorkspace(workspace: any, bindings: readonly WebGeneratorBinding[], reviewedCoreTypes: ReadonlySet<string>, owner: GenerationOwner, shadows:readonly WebShadowBinding[]=[]) {
  const byShadow=new Map(shadows.map(shadow=>[shadow.nativeType,shadow]));
  const byNative = new Map<string, WebGeneratorBinding>(), bySource = new Map<string, WebGeneratorBinding>();
  for (const binding of bindings) {
    if (byNative.has(binding.block.nativeOpcode) || bySource.has(binding.block.sourceOpcode)) throw new Error('网页生成器opcode绑定冲突。');
    byNative.set(binding.block.nativeOpcode,binding); bySource.set(binding.block.sourceOpcode,binding);
  }
  const seen = new Map<any, BlockLike>();
  const current = () => { if (!owner.isCurrent()) throw new Error('网页源码生成的工程代次已变化。'); };
  const wrap = (block: any): BlockLike | null => {
    current(); if (!block) return null;
    if (seen.has(block)) return seen.get(block)!;
    const binding = byNative.get(block.type);
    const shadow=byShadow.get(block.type);
    if (!binding && !shadow && !reviewedCoreTypes.has(block.type)) throw new Error('原网页生成器尚未支持当前真实积木：' + String(block.type));
    const fieldName=(name:string)=>shadow&&name===shadow.sourceFieldName?shadow.nativeFieldName:name;
    const fieldView=(field:any)=>field?Object.create(field,{
      name:{get:()=>shadow&&field.name===shadow.nativeFieldName?shadow.sourceFieldName:field.name},
      value_:{get:()=>typeof field.getValue==='function'?field.getValue():field.value_},
      text_:{get:()=>typeof field.getText==='function'?field.getText():field.text_}
    }):field;
    const value: BlockLike&{readonly colour_?:string} = {
      get id(){current();return block.id;},get type(){current();return shadow?.sourceType??binding?.block.sourceOpcode ?? block.type;},
      get disabled(){current();return block.disabled;},get startHat_(){current();return binding?['hat','event'].includes(String(binding.block.sourceInfo.blockType)):block.startHat_;},get category_(){current();return shadow||reviewedScalarShadows.has(block.type)?undefined:block.category_;},
      get colour_(){current();return shadow?.sourceType==='colour_palette'?block.getFieldValue(shadow.nativeFieldName):block.colour_??block.getColour?.();},
      get outputShape_(){current();return block.outputShape_;},get parentBlock_(){return wrap(block.parentBlock_);},
      get outputConnection(){current();return block.outputConnection ? {dfCheck_:block.outputConnection.dfCheck_}:undefined;},
      get inputList(){current();return block.inputList.map((input:any)=>({name:input.name,type:input.type,connection:input.connection ? {check_:input.connection.check_,dfCheck_:input.connection.dfCheck_}:undefined,
        fieldRow:input.fieldRow.map(fieldView)}));},
      getInputTargetBlock(name:string){return wrap(block.getInputTargetBlock(name));},getNextBlock(){return wrap(block.getNextBlock());},
      getFieldValue(name:string){current();return block.getFieldValue(fieldName(name));},getField(name:string){current();return fieldView(block.getField(fieldName(name)));},getCommentText(){current();return block.getCommentText();},toString(){current();return block.toString();},
    };
    seen.set(block,value);return value;
  };
  // Validate every real block, including detached scripts and shadows. The
  // formal walker still owns its reviewed disabled/detached execution policy.
  for (const block of workspace.getAllBlocks(false)) wrap(block);
  return Object.freeze({
    roots:()=>{current();return workspace.getTopBlocks(true).map(wrap) as BlockLike[];},
    getCodeOpcodeFunction:(sourceOpcode:string)=>{current();const binding=bySource.get(sourceOpcode);return binding ? (collector:WebCppCollector,block:BlockLike,parameters:ParameterMap)=>binding.generate(collector,block,parameters) : undefined;},
    assertCurrent:current,
  });
}
