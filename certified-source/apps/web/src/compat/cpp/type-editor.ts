import type{MindplusDocumentSession}from'../../mindplus-document/session.ts';
export const CPP_TYPE_EVENT='ccraft_cpp_type';
export interface CppVariableRow {targetId:string;variableId:string;name:string;owner:string;kind:'scalar'|'list';typeId:string|null}
export function cppTypeEditor(vm:any,view:()=>{session:MindplusDocumentSession|null;documentId:number;pageId:string;Blockly:any;workspace:any},changed:()=>void){
  const targets=()=>vm.runtime.targets.filter((target:any)=>target.isStage||target.isOriginal);
  const project=()=>JSON.parse(vm.toJSON());
  function rows():CppVariableRow[]{const current=view();if(!current.session)return[];const list=targets(),types=current.session.compilationView(project(),list.map((target:any)=>target.id)).variableTypes;
    return list.flatMap((target:any,index:number)=>Object.values(target.variables).filter((variable:any)=>!variable.type||variable.type==='list').map((variable:any)=>{
      const kind=variable.type==='list'?'list':'scalar',type=types.find(item=>item.canonical?.targetIndex===index&&item.canonical?.variableId===variable.id&&item.canonical?.kind===kind)?.canonical?.typeId??null;
      return{targetId:target.id,variableId:variable.id,name:variable.name,owner:target.getName(),kind,typeId:type};
    }));
  }
  function apply(row:CppVariableRow,typeId:string|null,scope:{documentId:number;pageId:string}){
    const current=view();if(!current.session||current.documentId!==scope.documentId||current.pageId!==scope.pageId)throw new Error('变量类型事件属于另一个工程页面。');
    current.session.setVariableType(row.targetId,row.variableId,row.kind,typeId);changed();
  }
  function set(row:CppVariableRow,typeId:string|null,group?:string){
    if(typeId===row.typeId)return;const current=view(),B=current.Blockly,scope={documentId:current.documentId,pageId:current.pageId};
    if(!current.session||!B?.Events?.Abstract||!current.workspace)throw new Error('C++ 变量类型编辑器尚未就绪。');
    class TypeChange extends B.Events.Abstract {
      type=CPP_TYPE_EVENT; row:CppVariableRow;oldType:string|null;newType:string|null;scope:typeof scope;
      constructor(){super();this.workspaceId=current.workspace.id;this.row={...row};this.oldType=row.typeId;this.newType=typeId;this.scope=scope;if(group)this.group=group;}
      isNull(){return this.oldType===this.newType;}
      run(forward:boolean){apply(this.row,forward?this.newType:this.oldType,this.scope);}
      toJson(){return{...super.toJson(),row:this.row,oldType:this.oldType,newType:this.newType,scope:this.scope};}
    }
    const event=new TypeChange();event.run(true);B.Events.fire(event);
  }
  async function create(name:string,typeId:'number'|'string'|'boolean'|'list-string'){
    if(!name.trim())return;const current=view(),B=current.Blockly,workspace=current.workspace,id=crypto.randomUUID(),group=crypto.randomUUID();
    if(!current.session||!workspace||!B)throw new Error('C++ 变量类型编辑器尚未就绪。');
    const previous=B.Events.getGroup();B.Events.setGroup(group);
    try{
      workspace.createVariable(name,typeId==='list-string'?B.LIST_VARIABLE_TYPE:'',id);
      const deadline=Date.now()+3000;let target;
      while(Date.now()<deadline){target=targets().find((target:any)=>target.variables[id]);if(target)break;await new Promise(resolve=>setTimeout(resolve,10));}
      if(!target)throw new Error('原生变量创建尚未完成。');
      const after=view();if(after.documentId!==current.documentId||after.pageId!==current.pageId)throw new Error('创建变量期间工程页已变化。');
      set({targetId:target.id,variableId:id,name,owner:target.getName(),kind:typeId==='list-string'?'list':'scalar',typeId:null},typeId,group);
    }finally{B.Events.setGroup(previous);}
  }
  return{rows,set,create};
}
