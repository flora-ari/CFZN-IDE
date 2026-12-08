interface GhostView {
  node: HTMLElement; widget: any; decorations: string[]; zone?: string; raf: number;
  position: { lineNumber: number; column: number }; hidden?: () => void; wasVisible: boolean;
}
/** Native view whitespace and DOM only. No preview model, value edits, or undo. */
export class FimGhost {
  private editor: any; private current?: GhostView; private subscriptions: { dispose(): void }[] = []; private sequence = 0;
  constructor(editor: any) {
    this.editor = editor;
    for (const name of ['onDidScrollChange','onDidLayoutChange','onDidChangeConfiguration']) {
      const sub = editor[name]?.(() => this.layout()); if (sub) this.subscriptions.push(sub);
    }
  }
  show(text: string, position: { lineNumber: number; column: number }, painted?: () => void, hidden?: () => void) {
    const editor = this.editor, model = editor.getModel(), host = editor.getDomNode(), document = host.ownerDocument;
    const suffix = model.getLineContent(position.lineNumber).slice(position.column - 1), lines = text.split('\n');
    if (!text || /\r/.test(text) || /[\u0590-\u08ff\u202a-\u202e\u2066-\u2069]/.test(text + suffix)) return false;
    const cursor = editor.getScrolledVisiblePosition(position), start = editor.getScrolledVisiblePosition({lineNumber:position.lineNumber,column:1}), end = editor.getScrolledVisiblePosition({lineNumber:position.lineNumber,column:model.getLineMaxColumn(position.lineNumber)});
    if (!cursor || !start || !end || start.top !== end.top || cursor.top !== start.top || !host.clientWidth || !host.clientHeight) return false;
    const node = document.createElement('span'); node.className='blocksense-fim-preview'; node.dataset.testid='blocksense-fim-ghost'; node.setAttribute('aria-hidden','true');
    editor.applyFontInfo(node); node.style.lineHeight=cursor.height+'px'; node.style.tabSize=String(model.getOptions().tabSize);
    const fromStart=lines.length>1||/[\t]/.test(text+suffix);
    if(fromStart){const prefix=document.createElement('span');prefix.textContent=model.getLineContent(position.lineNumber).slice(0,position.column-1);prefix.style.opacity='0';node.append(prefix);}
    lines.forEach((line: string,index: number)=>{
      if(index)node.append(document.createTextNode('\n'));
      const part=document.createElement('span');part.className='blocksense-fim-insert';part.dataset.fimLine=String(index);part.textContent=line;
      node.append(part);
    });
    const tail=document.createElement('span');tail.textContent=suffix;node.append(tail);
    const id='blocksense.fim.'+(++this.sequence), anchor=fromStart?{lineNumber:position.lineNumber,column:1}:position;
    const view:GhostView={node,widget:{getId:()=>id,getDomNode:()=>node,getPosition:()=>({position:anchor,preference:[0]})},decorations:[],raf:0,position,hidden,wasVisible:false};
    try {
      if(suffix)view.decorations=editor.deltaDecorations([],[{range:{startLineNumber:position.lineNumber,startColumn:position.column,endLineNumber:position.lineNumber,endColumn:model.getLineMaxColumn(position.lineNumber)},options:{inlineClassName:'blocksense-fim-mask',stickiness:1}}]);
      if(lines.length>1)editor.changeViewZones((accessor:any)=>{const spacer=document.createElement('div');spacer.style.pointerEvents='none';spacer.setAttribute('aria-hidden','true');view.zone=accessor.addZone({afterLineNumber:position.lineNumber,heightInLines:lines.length-1,domNode:spacer,suppressMouseDown:true});});
      editor.addContentWidget(view.widget);editor.layoutContentWidget(view.widget);editor.render(true);
      if(!this.painted(view)){this.remove(view);return false;}
    }catch{this.remove(view);return false;}
    const old=this.current;this.current=view;if(old)this.remove(old);
    view.wasVisible=true;
    view.raf=requestAnimationFrame(()=>{if(this.current===view&&this.painted(view))painted?.();});
    return true;
  }
  private painted(view:GhostView) {
    if(!view.node.isConnected)return false;
    const viewport=this.editor.getDomNode().getBoundingClientRect();
    return [...view.node.querySelectorAll('[data-fim-line]')].some(node=>{const box=node.getBoundingClientRect();return box.width>0&&box.height>0&&box.bottom>viewport.top&&box.top<viewport.bottom&&box.right>viewport.left&&box.left<viewport.right;});
  }
  private layout() {
    const view=this.current;if(!view)return;
    const model=this.editor.getModel();if(!model){this.hide();return;}const a=this.editor.getScrolledVisiblePosition({lineNumber:view.position.lineNumber,column:1}),b=this.editor.getScrolledVisiblePosition({lineNumber:view.position.lineNumber,column:model.getLineMaxColumn(view.position.lineNumber)});
    if(!a||!b||a.top!==b.top){this.hide();view.hidden?.();return;}
    this.editor.applyFontInfo(view.node);this.editor.layoutContentWidget(view.widget);
    const visible=this.painted(view);if(view.wasVisible&&!visible)view.hidden?.();view.wasVisible=visible;
  }
  visible(){return !!this.current&&this.painted(this.current);}
  private remove(view:GhostView){cancelAnimationFrame(view.raf);try{this.editor.removeContentWidget(view.widget);if(view.zone)this.editor.changeViewZones((a:any)=>a.removeZone(view.zone));if(view.decorations.length)this.editor.deltaDecorations(view.decorations,[]);}finally{view.node.remove();}}
  hide(){const view=this.current;this.current=undefined;if(view)this.remove(view);}
  dispose(){this.hide();for(const sub of this.subscriptions)sub.dispose();this.subscriptions=[];}
}
