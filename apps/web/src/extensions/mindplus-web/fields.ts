/** Own fields on the real Blockly object. No source factory or global widget is patched. */
export interface WebShadowMapping {
  readonly nativeType: string; readonly sourceType: string;
  readonly nativeFieldName: string; readonly sourceFieldName: string;
}
export interface WebFieldsProjection {
  readonly blocks: readonly any[];
  readonly customFieldTypes: Readonly<Record<string, any>>;
  readonly shadows: readonly WebShadowMapping[];
}
export class WebFieldProjectionError extends Error {
  readonly opcode: string; readonly argument: string; readonly sourceType: string;
  constructor(opcode: string, argument: string, sourceType: string, message: string) {
    super(`${opcode} / ${argument} (${sourceType})：${message}`);
    this.name='WebFieldProjectionError';this.opcode=opcode;this.argument=argument;this.sourceType=sourceType;
  }
}

const ownNames={slider:'field_cfzn_web_slider_v1',piano:'field_cfzn_web_piano_hz_v1',colour_palette:'field_cfzn_web_palette_v1'} as const;
const installed=new WeakMap<object,Map<string,any>>();
const object=(value:any):value is Record<string,any>=>!!value&&typeof value==='object'&&!Array.isArray(value);
const copy=(value:any):any=>Array.isArray(value)?value.map(copy):object(value)?Object.fromEntries(Object.entries(value).map(([key,v])=>[key,copy(v)])):value;
const encode=(value:unknown)=>Array.from(new TextEncoder().encode(JSON.stringify(value)),byte=>byte.toString(16).padStart(2,'0')).join('');
const fail=(op:string,arg:string,type:string,message:string):never=>{throw new WebFieldProjectionError(op,arg,type,message);};
const frequencies=[131,139,147,156,165,175,185,196,208,220,233,247,262,277,294,311,330,349,370,392,415,440,466,494,523,554,587,622,659,698,740,784,831,880,932,988] as const;
const notes=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'] as const;
const noteKey=(index:number)=>['LOW','MIDDLE','HIGH'][Math.floor(index/12)]+'_'+notes[index%12]!.replace('#','$');
const label=(B:any,hz:string)=>{const at=frequencies.findIndex(value=>String(value)===hz);return at<0?`${hz} Hz`:String(B.Msg?.[noteKey(at)]??`${notes[at%12]}${3+Math.floor(at/12)}`);};

function makeSlider(B:any) {
  return class WebSlider extends B.FieldSlider {
    static fromJson(options:any){return new this(options.value,options.min,options.max,options.precision);}
    constructor(value:unknown,min:number,max:number,precision:number){
      super(value,min,max,precision);
      this.cfznStep_=precision;
      // Source slider validation permits typed numeric decimals even for step 1.
      this.setRestrictor?.(/[\d.eE+\-]/);
    }
    classValidator(value:unknown){
      if(value===null)return null;
      const number=Number(value);if(!Number.isFinite(number)||number<this.min_||number>this.max_)return null;
      const step=String(this.cfznStep_??this.precision_??1);
      if(step.includes('.')){
        const digits=step.split('.')[1]?.length||1,input=String(value);
        if((input.includes('.')&&(input.split('.')[1]?.length||1)!==digits)||input.endsWith('.'))return null;
        return input;
      }
      return String(number);
    }
    setValue(value:unknown){
      const next=this.callValidator(value);if(next===null)return;
      const previous=this.getValue();
      if(previous!==next&&this.sourceBlock_&&B.Events.isEnabled())B.Events.fire(new B.Events.BlockChange(this.sourceBlock_,'field',this.name,previous,next));
      B.Field.prototype.setText.call(this,next);
    }
    setText(value:unknown){this.setValue(value);}
    showEditor_(){
      super.showEditor_();
      // The original static positioning helper forwards its receiver as owner.
      B.DropDownDiv.showPositionedByBlock.call(this,this,this.sourceBlock_);
    }
    dispose(){
      B.DropDownDiv.hideIfOwner(this);
      for(const event of this.boundEvents_??[])B.unbindEvent_?.(event);
      this.boundEvents_=[];super.dispose();
    }
  };
}

function makePiano(B:any) {
  return class WebPiano extends B.FieldTextInput {
    static fromJson(options:any){return new this(options.value);}
    constructor(value:unknown){super(value);this.addArgType?.('piano');}
    classValidator(value:unknown){
      if(value===null)return null;
      let text=String(value),at=frequencies.findIndex((hz,index)=>text===B.Msg?.[noteKey(index)]||text===noteKey(index)||text===label(B,String(hz)));
      if(at>=0)text=String(frequencies[at]);
      const number=Number(text.replace(/[a-zA-Z_]/g,''));
      return !Number.isFinite(number)||number<0||number>5000?null:String(number);
    }
    getValue(){return this.value_;}
    setValue(value:unknown){
      const next=this.callValidator(value);if(next===null)return;
      const previous=this.value_;
      if(previous!==next&&this.sourceBlock_&&B.Events.isEnabled())B.Events.fire(new B.Events.BlockChange(this.sourceBlock_,'field',this.name,previous,next));
      this.value_=next;B.Field.prototype.setText.call(this,label(B,next));
      this.updatePiano_?.();
    }
    setText(value:unknown){this.setValue(value);}
    showEditor_(){
      B.FieldTextInput.prototype.showEditor_.call(this,this.useTouchInteraction_);
      const input=B.FieldTextInput.htmlInput_;if(input){input.value=String(this.getValue());input.oldValue_=String(this.getValue());}
      const doc=this.sourceBlock_?.getSvgRoot?.()?.ownerDocument;
      if(!doc)throw new Error('钢琴字段缺少真实工作区 DOM。');
      const container=doc.createElement('div'),keyboard=doc.createElement('div'),detail=doc.createElement('div');
      container.className='cfzn-web-piano';container.setAttribute('role','group');container.setAttribute('aria-label','音调（Hz）');
      Object.assign(container.style,{padding:'10px',maxWidth:'min(480px, 90vw)',overflowX:'auto'});
      Object.assign(keyboard.style,{position:'relative',width:'462px',height:'100px',whiteSpace:'nowrap'});
      detail.setAttribute('aria-live','polite');detail.style.textAlign='center';container.append(keyboard,detail);
      let whites=0;const buttons:any[]=[];
      const update=()=>{detail.textContent=`${label(B,String(this.getValue()))} · ${this.getValue()} Hz`;for(const button of buttons){const selected=button.dataset.webPianoHz===String(this.getValue());button.setAttribute('aria-pressed',String(selected));button.style.boxShadow=selected?'inset 0 0 0 3px #4c97ff':'';}};
      for(let index=0;index<frequencies.length;index++){
        const hz=frequencies[index]!,black=notes[index%12]!.includes('#'),button=doc.createElement('button');
        button.type='button';button.dataset.webPianoHz=String(hz);button.title=`${label(B,String(hz))} · ${hz} Hz`;button.setAttribute('aria-label',button.title);
        Object.assign(button.style,{position:'absolute',left:`${black?whites*22-7:whites++*22}px`,top:'0',width:black?'14px':'22px',height:black?'62px':'100px',background:black?'#222':'#fff',color:black?'#fff':'#222',border:'1px solid #777',borderRadius:'0 0 3px 3px',padding:'0',zIndex:black?'2':'1',cursor:'pointer'});
        button.addEventListener('pointerdown',(event:any)=>event.preventDefault());
        button.addEventListener('mouseenter',()=>{detail.textContent=button.title;});button.addEventListener('mouseleave',update);
        button.addEventListener('click',()=>{this.setValue(String(hz));if(input){input.value=String(this.getValue());input.oldValue_=String(this.getValue());}update();});
        keyboard.appendChild(button);buttons.push(button);
      }
      this.updatePiano_=update;update();
      B.DropDownDiv.hideWithoutAnimation();B.DropDownDiv.clearContent();B.DropDownDiv.getContentDiv().appendChild(container);
      B.DropDownDiv.setColour(this.sourceBlock_.getColour(),'#dddddd');
      if(typeof this.sourceBlock_.parentBlock_?.getCategory==='function')B.DropDownDiv.setCategory(this.sourceBlock_.parentBlock_.getCategory());
      // This original helper forwards its receiver as the dropdown owner.
      B.DropDownDiv.showPositionedByBlock.call(this,this,this.sourceBlock_,()=>{this.updatePiano_=undefined;});
    }
    dispose(){B.DropDownDiv.hideIfOwner(this);this.updatePiano_=undefined;super.dispose();}
  };
}

function makePalette(B:any) {
  return class WebPalette extends B.FieldColour {
    static fromJson(options:any){return new this(options.colour,options.colours,options.columns);}
    constructor(colour:string,colours?:readonly string[]|null,columns?:number){super(colour);if(colours!==undefined)this.setColours(colours===null?null:[...colours]);if(columns!==undefined)this.setColumns(columns);}
  };
}

function implementation(B:any,type:keyof typeof ownNames,op:string,arg:string){
  if(!B||typeof B.Field?.register!=='function'||typeof B.Field?.fromJson!=='function'||!object(B.Field.TYPE_MAP_))fail(op,arg,type,'真实 Blockly 字段注册能力不可达');
  let entries=installed.get(B);if(!entries){entries=new Map();installed.set(B,entries);}
  const name=ownNames[type],previous=entries.get(name),actual=B.Field.TYPE_MAP_[name];
  if(previous){if(actual!==previous)fail(op,arg,type,'自有字段注册已被替换');return previous;}
  if(Object.hasOwn(B.Field.TYPE_MAP_,name))fail(op,arg,type,'字段类型与既有注册冲突');
  const required=type==='slider'?['FieldSlider','FieldTextInput']:type==='piano'?['FieldTextInput']:['FieldColour'];
  for(const member of required)if(typeof B[member]!=='function')fail(op,arg,type,'真实 Blockly 缺少 '+member);
  if((type==='piano'||type==='slider')&&(!B.DropDownDiv||!B.Events))fail(op,arg,type,'字段缺少真实 Dropdown/Events');
  const Class=type==='slider'?makeSlider(B):type==='piano'?makePiano(B):makePalette(B);
  B.Field.register(name,Class);if(B.Field.TYPE_MAP_[name]!==Class)fail(op,arg,type,'字段注册未写入原生 registry');entries.set(name,Class);return Class;
}

/** Source descriptors are immutable inputs. Source field names/codecs survive native projection. */
export function projectWebFields(B:any,categoryId:string,blocks:readonly any[]):WebFieldsProjection {
  if(typeof categoryId!=='string'||!/^C[a-f0-9]+$/.test(categoryId))throw new Error('网页字段缺少已审原生类别身份。');
  const customFieldTypes:Record<string,any>=Object.create(null),shadows:WebShadowMapping[]=[];
  const projected=blocks.map(source=>{
    if(!object(source))return source;
    const block=copy(source),op=String(source.opcode??''),texts=Array.isArray(source.text)?source.text:[source.text];
    const used=new Set<string>();for(const text of texts)if(typeof text==='string')for(const match of text.matchAll(/\[([^\]]+)\]/g))used.add(match[1]!);
    if(!object(source.arguments))return block;
    for(const [name,value]of Object.entries(source.arguments)){
      // Original stray inputTypes arrays are not actual text placeholders.
      if(!used.has(name))continue;
      if(!object(value))fail(op,name,'undefined','实际占位符参数描述无效');
      if(value.menu!==undefined)continue;
      const type=String(value.type);
      if(['number','string','Boolean','angle','color'].includes(type)){
        if(type==='color'&&object(value.inputParams)){
          if(value.inputParams.showPicker===false)fail(op,name,type,'隐藏颜色选择器语义尚未映射');
          if(value.defaultValue===undefined&&(value.inputParams.colour!==undefined||value.inputParams.color!==undefined))block.arguments[name].defaultValue=value.inputParams.colour??value.inputParams.color;
        }
        continue;
      }
      if(type!=='slider'&&type!=='piano'&&type!=='colour_palette')fail(op,name,type,'该真实参数控件尚未投影，不能以空 shadow 或默认 0 替代');
      const params=object(value.inputParams)?value.inputParams:{};
      let fieldName:string,sourceType:string,args:any,output:string;
      if(type==='slider'){
        const min=Number(params.rangeMin??0),max=Number(params.rangeMax??255),step=Number(params.step||1),initial=Number(value.defaultValue??90);
        if(![min,max,step,initial].every(Number.isFinite)||max<min||step<=0||initial<min||initial>max)fail(op,name,type,'滑块范围、步长或原默认值无效');
        fieldName='NUM';sourceType='math_slider';output='Number';args={type:ownNames.slider,name:fieldName,value:initial,min,max,precision:step};
      }else if(type==='piano'){
        const initial=Number(value.defaultValue??131);if(!Number.isFinite(initial)||initial<0||initial>5000)fail(op,name,type,'原音调不在 0..5000 Hz 值域');
        fieldName='PIANO';sourceType='piano';output='String';args={type:ownNames.piano,name:fieldName,value:initial};
      }else{
        const colour=params.colour??params.color??value.defaultValue??'#0000ff';
        if(typeof colour!=='string'||!/^#[a-f0-9]{3}(?:[a-f0-9]{3})?$/i.test(colour))fail(op,name,type,'原调色板颜色不是可保全的 #hex');
        if(params.colours!==undefined&&params.colours!==null&&(!Array.isArray(params.colours)||!params.colours.every((item:any)=>typeof item==='string'&&/^#[a-f0-9]{3}(?:[a-f0-9]{3})?$/i.test(item))))fail(op,name,type,'原调色板颜色列表无效');
        if(params.columns!==undefined&&(!Number.isSafeInteger(Number(params.columns))||Number(params.columns)<0))fail(op,name,type,'原调色板列数无效');
        fieldName='COLOUR';sourceType='colour_palette';output='Colour';args={type:ownNames.colour_palette,name:fieldName,colour,...(params.colours!==undefined?{colours:params.colours===null?null:[...params.colours]}:{}),...(params.columns!==undefined?{columns:Number(params.columns)}:{})};
      }
      const Class=implementation(B,type as keyof typeof ownNames,op,name),key='F'+encode([op,name]),nativeType=categoryId+'_'+key;
      customFieldTypes[key]=Object.freeze({args0:[Object.freeze(args)],output,outputShape:B.OUTPUT_SHAPE_ROUND??2,implementation:Class});
      block.arguments[name]={...block.arguments[name],type:key};
      shadows.push(Object.freeze({nativeType,sourceType,nativeFieldName:fieldName,sourceFieldName:fieldName}));
    }
    return block;
  });
  return Object.freeze({blocks:Object.freeze(projected),customFieldTypes:Object.freeze(customFieldTypes),shadows:Object.freeze(shadows)});
}
