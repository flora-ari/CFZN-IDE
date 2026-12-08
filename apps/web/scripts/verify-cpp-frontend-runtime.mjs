// Called only by the existing immutable-bundle GUI runner. No server, compiler or hardware.
import assert from'node:assert/strict';import fs from'node:fs';import{resolve}from'node:path';import{createHash}from'node:crypto';import{unzipSync,zipSync,strFromU8,strToU8}from'fflate';

export async function verifyCppFrontend(ctx){
  const{root,output,dist,page,frame,bridge,readyState,capturedAssets,errors,requests,parentRequests,api,dialogs,promptAnswers,cppDefinitionCandidate,cppCandidateModuleSha}=ctx;
  const chooserInputs=[],original=resolve(root,'.runtime/mindplus-import-20261207/samples/community-uno-blink.mp');
  const settle=async()=>frame.waitForFunction(()=>!document.querySelector('[data-testid="import-project"]')?.disabled&&!/正在/.test(document.querySelector('[data-testid="project-status"]')?.textContent||''));
  const importFile=async(path,previous)=>{
    const notice=page.getByRole('button',{name:'关闭提示',exact:true});if(await notice.count())await notice.click();await settle();
    const[chooser]=await Promise.all([page.waitForEvent('filechooser'),frame.getByRole('button',{name:'导入',exact:true}).click()]);chooserInputs.push(await chooser.element().getAttribute('accept'));await chooser.setFiles(path);
    const deadline=Date.now()+30000;let state;
    do{state=await bridge('GET_STATE');if(state.documentId>previous)break;await new Promise(resolve=>setTimeout(resolve,20));}while(Date.now()<deadline);
    assert.equal(state.documentId,previous+1);assert.equal(state.document.activePageId,'page1');await settle();return state;
  };
  const waitCpp=async()=>{
    await frame.getByLabel('生成文件',{exact:true}).waitFor({timeout:30000});
    return frame.evaluate(()=>window.__modeStore.getState().scratchGui.code.codeEditorValue);
  };
  const getB=async()=>frame.evaluate(()=>{window.__modeVm.runtime.emit('DEVICE_EXTENSION_ADDED',{defineMessages:B=>{window.__modeBlocks=B;return B;}});return !!window.__modeBlocks;});
  const snapshot=async()=>({state:await bridge('GET_STATE'),gui:await frame.evaluate(()=>({project:JSON.parse(window.__modeVm.toJSON()),code:window.__modeStore.getState().scratchGui.code.codeEditorValue,blocks:window.__modeBlocks?.getMainWorkspace().getAllBlocks(false).map(block=>({id:block.id,type:block.type}))}))});
  const exportFile=async name=>{
    await settle();const[download]=await Promise.all([page.waitForEvent('download'),frame.getByRole('button',{name:'导出',exact:true}).click()]);const path=resolve(output,name);await download.saveAs(path);await settle();return{path,files:unzipSync(fs.readFileSync(path))};
  };
  const real=await importFile(original,readyState.documentId),blinkCpp=await waitCpp();await getB();
  const{verifyUnoBlinkCpp}=await import('../../../tests/mindplus-cpp-assertions-20261207.mjs');verifyUnoBlinkCpp(blinkCpp);
  fs.writeFileSync(resolve(output,'real-uno.ino'),blinkCpp);await page.screenshot({path:resolve(output,'real-uno.png')});
  console.log('PASS actual App real Uno import -> C3 Worker -> generated setup/loop.');
  // A real C1 upload page can carry typed metadata without the new module.
  await frame.getByRole('button',{name:'变量类型',exact:true}).click();
  await frame.locator('.cfzn-cpp-types select').first().selectOption('string');await waitCpp();
  await frame.locator('[data-cfzn-current-device]').click();await frame.getByRole('button',{name:'ESP32',exact:true}).click();
  await frame.waitForFunction(()=>window.__modeStore.getState().scratchGui.device.deviceId==='arduinoEsp32');
  await frame.waitForFunction(()=>!document.querySelector('button[aria-label="ESP32"]')?.disabled);
  if(await frame.getByText('返回',{exact:true}).count())await frame.getByText('返回',{exact:true}).click();
  await frame.locator('[data-testid="cpp-preview"] [role="alert"]').waitFor();
  const boardBoundary={state:await bridge('GET_STATE'),gui:await frame.evaluate(()=>({device:window.__modeStore.getState().scratchGui.device,project:JSON.parse(window.__modeVm.toJSON()),code:window.__modeStore.getState().scratchGui.code.codeEditorValue,cppUi:document.querySelector('[data-testid="cpp-preview"]')?.textContent??null}))};
  fs.writeFileSync(resolve(output,'board-boundary.json'),JSON.stringify(boardBoundary,null,2));
  assert.match(boardBoundary.gui.cppUi,/BOARD_UNSUPPORTED/);assert.equal(boardBoundary.gui.device.deviceId,'arduinoEsp32');
  console.log('C3 board boundary observed: '+JSON.stringify({device:boardBoundary.gui.device.deviceId,cppUi:boardBoundary.gui.cppUi}));
  const restored=await importFile(original,boardBoundary.state.documentId);await waitCpp();

  // Explicitly derived: actual original media/page envelope, reviewed canonical
  // string/list/procedure ABI, not claimed to be an original parameterized sample.
  const fixture=unzipSync(fs.readFileSync(original)),source=JSON.parse(strFromU8(fixture['project.json'])),upload=source.page1,stage=upload.targets.find(target=>target.isStage),sprite=upload.targets.find(target=>!target.isStage);
  for(const target of upload.targets)target.blocks={};
  stage.strings={'c3-msg':['消息','saved text must not initialize C++']};stage.variables={'c3-count':['计数',9821]};stage.lists={'c3-items':['项目列表',['saved list must not initialize C++']]};
  const blocks=sprite.blocks,b=(id,opcode,parent,next,fields={},inputs={},extra={})=>blocks[id]={opcode,parent,next,fields,inputs,shadow:false,topLevel:parent===null,...extra};
  b('c3-hat','arduino.arduino_functions',null,'c3-set',{}, {},{x:64,y:64});
  b('c3-set','data_setStringto','c3-hat','c3-add',{STRING:['消息','c3-msg']},{VALUE:[3,'c3-substring',[10,'hello']]});
  b('c3-substring','operator_textsrobotseven','c3-set',null,{LIST1:['first',null],LIST2:['first',null]},{STRING1:[1,[10,'hello']],STRING2:[1,[4,'1']],STRING3:[1,[4,'3']]});
  b('c3-add','data_addtolist','c3-set','c3-count-set',{LIST:['项目列表','c3-items']},{ITEM:[3,'c3-string',[10,'']]});b('c3-string','data_string','c3-add',null,{STRING:['消息','c3-msg']});
  b('c3-count-set','data_setvariableto','c3-add','c3-call',{VARIABLE:['计数','c3-count']},{VALUE:[3,'c3-length',[4,'0']]});b('c3-length','data_lengthoflist','c3-count-set',null,{LIST:['项目列表','c3-items']});
  const proccode='显示 %s',argumentids='["c3-arg"]';
  b('c3-call','procedures_call','c3-count-set','c3-loop',{}, {'c3-arg':[1,[10,'中文']]},{mutation:{tagName:'mutation',children:[],proccode,argumentids,warp:'false'}});
  b('c3-loop','control_loop','c3-call',null);
  b('c3-definition','procedures_definition',null,'c3-serial',{}, {custom_block:[1,'c3-prototype']},{x:450,y:64});
  b('c3-prototype','procedures_prototype','c3-definition',null,{}, {'c3-arg':[1,'c3-argument-shadow']},{shadow:true,mutation:{tagName:'mutation',children:[],proccode,argumentids,argumentnames:'["内容"]',argumentdefaults:'[""]',warp:'false'}});
  b('c3-argument-shadow','argument_reporter_string_number','c3-prototype',null,{VALUE:['内容',null]}, {},{shadow:true});
  b('c3-serial','arduino.arduino_serial_send','c3-definition',null,{WAY:['string output',null],LINE:['Wrap',null]},{STRING:[3,'c3-argument',[10,'']]});
  b('c3-argument','argument_reporter_string_number','c3-serial',null,{VALUE:['内容',null]});
  fixture['project.json']=strToU8(JSON.stringify(source));const derivedPath=resolve(output,'derived-typed-core.mp');fs.writeFileSync(derivedPath,zipSync(fixture));
  const typed=await importFile(derivedPath,restored.documentId);const typedCpp=await waitCpp();await getB();
  assert.match(typedCpp,/SimpleList<String>/);assert.match(typedCpp,/dfstring\.substring/);assert.match(typedCpp,/push_back\(/);assert.match(typedCpp,/void DF_\w+\(String /);assert.match(typedCpp,/Serial\.println\(/);
  assert.doesNotMatch(typedCpp,/saved text|saved list|9821/);fs.writeFileSync(resolve(output,'derived-typed.ino'),typedCpp);
  const definitions=await frame.evaluate(()=>{
    const B=window.__modeBlocks;return Object.keys(window.CFZNOpenBlock.cppBlockDefinitions.blocks.reduce((all,entry)=>(all[entry.opcode]=B.Blocks[entry.opcode],all),{}));
  });assert.equal(definitions.length,15);
  await frame.getByRole('button',{name:'变量类型',exact:true}).click();
  const countType=frame.getByRole('combobox',{name:/^变量类型 .*计数$/});await countType.selectOption('string');await waitCpp();
  assert.equal(await countType.inputValue(),'string');
  await frame.evaluate(()=>window.__modeBlocks.getMainWorkspace().undo(false));await frame.waitForFunction(()=>[...document.querySelectorAll('.cfzn-cpp-types select')].find(select=>select.getAttribute('aria-label').endsWith('计数')).value==='');await waitCpp();
  await frame.evaluate(()=>window.__modeBlocks.getMainWorkspace().undo(true));await frame.waitForFunction(()=>[...document.querySelectorAll('.cfzn-cpp-types select')].find(select=>select.getAttribute('aria-label').endsWith('计数')).value==='string');await waitCpp();
  promptAnswers.push('新布尔');await frame.getByRole('button',{name:'新建布尔',exact:true}).click();
  const boolType=frame.getByRole('combobox',{name:/^变量类型 .*新布尔$/});await boolType.waitFor();assert.equal(await boolType.inputValue(),'boolean');
  await frame.evaluate(()=>window.__modeBlocks.getMainWorkspace().undo(false));await boolType.waitFor({state:'detached'});
  await frame.evaluate(()=>window.__modeBlocks.getMainWorkspace().undo(true));await boolType.waitFor();assert.equal(await boolType.inputValue(),'boolean');await waitCpp();
  await frame.evaluate(()=>{
    const B=window.__modeBlocks,workspace=B.getMainWorkspace(),block=workspace.newBlock('control_if_else_special','c3-editable-condition');block.initSvg();block.render();block.moveBy(64,300);
    workspace.getBlockById('c3-loop').getInput('SUBSTACK').connection.connect(block.previousConnection);
    block.getField('COUNT').getSvgRoot().setAttribute('data-probe-cpp-field','count');
    window.__cppTrace=[];const native=block.setEnabled;block.setEnabled=function(value){window.__cppTrace.push({time:Date.now(),enabled:value,inputs:this.inputList.map(input=>({name:input.name,target:this.getInputTargetBlock(input.name)?.type??null})),stack:new Error().stack});return native.call(this,value);};
    window.__cppEvents=[];workspace.addChangeListener(event=>window.__cppEvents.push({type:event.type,blockId:event.blockId,element:event.element,name:event.name,group:event.group,recordUndo:event.recordUndo,oldValue:event.oldValue,newValue:event.newValue,oldParentId:event.oldParentId,newParentId:event.newParentId,oldInputName:event.oldInputName,newInputName:event.newInputName}));
  });
  const shape=async count=>{
    await frame.waitForFunction(count=>{
      const workspace=window.__modeBlocks.getMainWorkspace(),block=workspace.getBlockById('c3-editable-condition'),target=window.__modeVm.editingTarget,parent=target.blocks.getBlock(block.id);
      return block.getFieldValue('COUNT')===count&&parent?.fields.COUNT.value===count&&parent.mutation?.count===count&&block.inputList.filter(input=>input.name.startsWith('CONDITION')).every(input=>{const child=block.getInputTargetBlock(input.name),node=child&&target.blocks.getBlock(child.id);return child?.isShadow()&&node?.shadow&&node.parent===parent.id&&parent.inputs[input.name]?.block===node.id;});
    },count);
    return frame.evaluate(()=>{const block=window.__modeBlocks.getMainWorkspace().getBlockById('c3-editable-condition'),target=window.__modeVm.editingTarget;return{count:block.getFieldValue('COUNT'),inputs:block.inputList.map(input=>input.name),vm:structuredClone(target.blocks.getBlock(block.id)),shadows:block.inputList.filter(input=>input.name.startsWith('CONDITION')).map(input=>structuredClone(target.blocks.getBlock(block.getInputTargetBlock(input.name).id)))};});
  };
  const initialBranch=await shape('1e');assert.equal(initialBranch.shadows.length,1);
  const chooseBranch=async label=>{await frame.locator('[data-probe-cpp-field="count"]').click();await frame.locator('.blocklyDropdownMenu .goog-menuitem').filter({hasText:label}).click();};
  await chooseBranch(/^1\s*个条件及否则$/);const two=await shape('2');assert.ok(two.inputs.includes('SUBSTACK2'));assert.equal(two.inputs.includes('CONDITION2'),false);
  await chooseBranch(/^2\s*个条件$/);const twoConditions=await shape('2e');assert.ok(twoConditions.inputs.includes('CONDITION2'));assert.equal(twoConditions.shadows.length,2);
  await frame.evaluate(()=>window.__modeBlocks.getMainWorkspace().undo(false));
  const undoneBranch=await shape('2');assert.equal(undoneBranch.inputs.includes('CONDITION2'),false);
  fs.writeFileSync(resolve(output,'branch-removal-debug.json'),JSON.stringify({twoConditions,undoneBranch,blocks:await frame.evaluate(()=>JSON.parse(window.__modeVm.toJSON()).targets.flatMap(target=>Object.entries(target.blocks)).filter(([id])=>id==='c3-editable-condition'||window.__modeBlocks.getMainWorkspace().getBlockById(id)?.getParent()?.id==='c3-editable-condition'))},null,2));
  const retiredShadow=await frame.evaluate(id=>({ui:!!window.__modeBlocks.getMainWorkspace().getBlockById(id),node:structuredClone(window.__modeVm.editingTarget.blocks.getBlock(id))}),twoConditions.shadows[1].id);
  assert.equal(retiredShadow.ui,false);assert.equal(undoneBranch.vm.inputs.CONDITION2.block,null);assert.equal(retiredShadow.node.shadow,true);assert.equal(retiredShadow.node.parent,null);assert.equal(retiredShadow.node.fields.NUM.value,'0');
  await frame.evaluate(()=>window.__modeBlocks.getMainWorkspace().undo(true));
  const redoneBranch=await shape('2e');
  await frame.evaluate(()=>{const B=window.__modeBlocks,workspace=B.getMainWorkspace(),xml=B.Xml.textToDom('<block type="control_wait" id="c3-user-branch-wait"><value name="DURATION"><shadow type="math_number"><field name="NUM">0.1</field></shadow></value></block>'),child=B.Xml.domToBlock(xml,workspace);workspace.getBlockById('c3-editable-condition').getInput('SUBSTACK2').connection.connect(child.previousConnection);});
  await frame.waitForFunction(()=>window.__modeVm.editingTarget.blocks.getBlock('c3-user-branch-wait')?.parent==='c3-editable-condition');
  fs.writeFileSync(resolve(output,'branch-events.json'),JSON.stringify(await frame.evaluate(()=>window.__cppEvents),null,2));
  await chooseBranch(/^1\s*个条件$/);const removedBranch=await shape('1e');assert.equal(removedBranch.inputs.includes('SUBSTACK2'),false);assert.equal(removedBranch.shadows.length,1);
  await frame.waitForFunction(()=>window.__modeVm.editingTarget.blocks.getBlock('c3-user-branch-wait')?.parent===null);
  if(cppDefinitionCandidate){
    // This preflight replaces only blocks.mjs. The old immutable worker does not
    // yet contain the newly reviewed retired-cache rule; validate its actual
    // interim GUI capture with the source candidate, not by patching that worker.
    await frame.waitForFunction(()=>window.__cppWorkerRequests.some(request=>request.capture.project.targets.some(target=>{const block=target.blocks['c3-editable-condition'];return block?.fields.COUNT[0]==='1e'&&block.mutation.count==='1e'&&target.blocks['c3-user-branch-wait']?.parent===null&&(!block.inputs.SUBSTACK2||block.inputs.SUBSTACK2[1]===null);} )));
    const interim=await frame.evaluate(()=>window.__cppWorkerRequests.findLast(request=>request.capture.project.targets.some(target=>{const block=target.blocks['c3-editable-condition'];return block?.fields.COUNT[0]==='1e'&&block.mutation.count==='1e'&&target.blocks['c3-user-branch-wait']?.parent===null&&(!block.inputs.SUBSTACK2||block.inputs.SUBSTACK2[1]===null);})).capture);
    const{graphToProgram}=await import('../src/compat/cpp/graph-to-ir.ts'),checked=await graphToProgram(interim);
    fs.writeFileSync(resolve(output,'interim-retired-cache-graph.json'),JSON.stringify({capture:interim,graph:checked,boundary:'Source graph candidate over actual settled interim GUI capture; old bundled worker is not modified.'},null,2));assert.equal(checked.ok,true,JSON.stringify(checked));
  }else await waitCpp();
  await frame.evaluate(()=>window.__modeBlocks.getMainWorkspace().undo(false));const restoredBranch=await shape('2e');assert.equal(restoredBranch.shadows.length,2);
  await frame.waitForFunction(()=>window.__modeVm.editingTarget.blocks.getBlock('c3-user-branch-wait')?.parent==='c3-editable-condition');
  fs.writeFileSync(resolve(output,'branch-events.json'),JSON.stringify(await frame.evaluate(()=>window.__cppEvents),null,2));
  const eventSettings=await frame.evaluate(()=>({enabled:window.__modeBlocks.Events.isEnabled(),recordUndo:window.__modeBlocks.Events.recordUndo,group:window.__modeBlocks.Events.getGroup()}));
  assert.equal(eventSettings.enabled,true);assert.equal(eventSettings.recordUndo,true);assert.equal(eventSettings.group,'');
  const editable={initialBranch,two,twoConditions,undoneBranch,retiredShadow,redoneBranch,removedBranch,restoredBranch,eventSettings,undoRedo:true,userBodyPreserved:true};await waitCpp();
  const edited=await snapshot();await page.screenshot({path:resolve(output,'typed-editor.png')});
  const saved=await exportFile('typed-complete.ob'),entry='cfzn/mindplus/document.json';assert.ok(saved.files[entry]);const manifest=JSON.parse(strFromU8(saved.files[entry]));
  assert.equal(manifest.pages[1].variableTypes.find(item=>item.canonical?.variableId==='c3-count').canonical.typeId,'string');
  assert.ok(manifest.pages[1].variableTypes.find(item=>item.source===null&&item.canonical?.typeId==='boolean'));
  for(const binding of manifest.source.entries){const record=manifest.files.find(file=>file.id===binding.fileId);assert.deepEqual(saved.files[record.storagePath],fixture[binding.path],'raw source preserved '+binding.path);}
  // Capture the actual post-save GUI graph and persisted type table together.
  // The host inserts only its current verified runtime/Profile identity later.
  await frame.evaluate(()=>window.CFZNOpenBlock.requestCppProgram());await waitCpp();
  const workSnapshot=await snapshot(),identity=JSON.parse(fs.readFileSync(resolve(root,'apps/web/vendor/mindplus/cpp-definition-set.json'))),active=manifest.pages.find(item=>item.id===manifest.activePageId);
  const expected={documentId:workSnapshot.state.documentId,editVersion:workSnapshot.state.editVersion,pageId:manifest.activePageId,pageEditRevision:active.editRevision,definitionSetSha256:identity.definitionSetSha256};
  if(cppDefinitionCandidate)expected.definitionSetSha256=await frame.evaluate(()=>window.__cppWorkerRequests.at(-1).capture.source.definitionSetSha256);
  await frame.waitForFunction(expected=>window.__cppWorkerResults.some(message=>message.result?.ok&&Object.entries(expected).every(([key,value])=>message.result.source[key]===value)),expected);
  const observed=await frame.evaluate(expected=>{const message=window.__cppWorkerResults.findLast(message=>message.result?.ok&&Object.entries(expected).every(([key,value])=>message.result.source[key]===value));return{request:window.__cppWorkerRequests.find(request=>request.requestId===message.requestId),message};},expected);
  const capture=observed.request.capture,graph=observed.message.graph,program=observed.message.result;
  assert.deepEqual(capture.project,workSnapshot.gui.project);assert.deepEqual(capture.variableTypes,active.variableTypes);assert.equal(graph.ok,true);
  assert.ok(Object.values(graph.ir.nodes).some(node=>node.sourceOpcode==='control_if_else_special'&&node.fields.COUNT.value==='2e'),'actual edited branch participates in the generated program');
  assert.equal(program.files.find(file=>file.path===program.entryPoint).content,workSnapshot.gui.code,'frozen codegen from actual GUI capture equals production Worker preview');
  const{compilationParts}=await import('../src/engine/cpp-compilation.ts');
  const snapshotParts=compilationParts({capture,result:program,modules:graph.ir.packages},{deviceId:'arduinoUno',profileId:'uno-avr',profileIdentitySha256:null});
  for(const[name,value]of[['gui-capture.json',capture],['gui-ir.json',graph.ir],['gui-program.json',program],['gui-snapshot-parts.json',snapshotParts]])fs.writeFileSync(resolve(output,name),JSON.stringify(value,null,2)+'\n');
  fs.writeFileSync(resolve(output,'gui-generated.ino'),workSnapshot.gui.code);
  const reopened=await importFile(saved.path,edited.state.documentId);const reloadedCpp=await waitCpp();assert.match(reloadedCpp,/SimpleList<String>/);assert.match(reloadedCpp,/dfstring\.substring/);
  const retained=await snapshot();await page.screenshot({path:resolve(output,'typed-reopened.png')});
  assert.equal(retained.gui.project.targets.flatMap(target=>Object.values(target.variables)).some(value=>value[0]==='新布尔'),true);
  assert.equal(retained.gui.project.targets.flatMap(target=>Object.entries(target.blocks)).some(([id])=>id==='c3-editable-condition'),true);
  fs.writeFileSync(resolve(output,'branch-enabled-trace.json'),JSON.stringify(await frame.evaluate(()=>window.__cppTrace),null,2));
  assert.deepEqual(errors,[]);assert.equal(api.physicalOpens,0);assert.equal(requests.some(item=>item.method==='POST'&&/\/(jobs|builds|uploads|prepare)(?:\/|$)/.test(item.path)),false);
  const freeze=JSON.parse(fs.readFileSync(resolve(root,'.runtime/mindplus-c3-frontend-20261207/source-freeze.json')));if(!cppDefinitionCandidate)for(const[path,sha]of Object.entries(freeze.files))assert.equal(createHash('sha256').update(fs.readFileSync(resolve(root,path))).digest('hex'),sha);
  fs.writeFileSync(resolve(output,'gui-cpp.json'),JSON.stringify({result:'PASS',validationKind:cppDefinitionCandidate?'external-definition component preflight, NOT final bundle':'final bundle',candidateModuleSha256:cppCandidateModuleSha,bundle:dist,capturedAssets,freeze:cppDefinitionCandidate?null:freeze.files,chooserInputs,real,typed,edited,reopened,retained,definitions,editable,dialogs,errors,requests,parentRequests,physicalOpens:api.physicalOpens,boundary:(cppDefinitionCandidate?'Only the site-owned external blocks.mjs is replaced in memory for preflight; original GUI/VM/Blockly and production worker stay from the old bundle. This does not validate the final replacement package. ':'')+'Actual authentication-build App in guest mode, captured original GUI/React/VM and production Worker. Real Uno source import; explicitly derived string/list/parameterized-void fixture, native editable blocks/type controls, undo/redo and complete OB reimport. Raw source/media retained. No project execution, compiler, EngineHost job, physical serial, camera/microphone, real API or service. EngineHost byte identity/reconciliation/upload handoff are separately fake-HTTP tested.'},null,2));
  console.log(JSON.stringify({result:'PASS',output,physicalOpens:0,jobs:0}));
}
