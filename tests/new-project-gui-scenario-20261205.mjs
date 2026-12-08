// Browser-neutral scenario for an already mounted, isolated real GUI fixture.
// This module neither launches a browser nor touches network/serial itself.
import assert from 'node:assert/strict';
export async function verifyNewProjectEntrypoint({entry,trigger,snapshot,physicalCounts,expectedMode,oldModuleIds=[]}) {
  assert.ok(['toolbar-bridge','native-default'].includes(entry));
  assert.ok(['upload','realtime'].includes(expectedMode),'caller must specify the new-project mode');
  const before=await snapshot(), counts=physicalCounts();
  assert.equal(before.hardware.connection,'open');
  assert.ok(before.gui.project.targets.some(t=>t.blocks['probe-broadcast']));
  assert.ok(before.gui.project.targets.some(t=>Object.hasOwn(t.broadcasts ?? {},'probe-message')),'fixture must contain the old broadcast variable');
  assert.ok(JSON.stringify(before.gui.code).includes('preserved manual draft'),'fixture must contain old manual source');
  for(const id of oldModuleIds) assert.ok((before.gui.project.extensions ?? []).includes(id),'fixture must contain old module '+id);
  await trigger(entry);
  const after=await snapshot();
  for(const key of ['sessionId','browserPortId','profileId','portId','connection'])
    assert.equal(after.hardware[key],before.hardware[key],entry+': '+key);
  assert.deepEqual(after.hardware.options,before.hardware.options);
  assert.deepEqual(after.gui.device,before.gui.device);
  const blocks=after.gui.project.targets.flatMap(t=>Object.values(t.blocks));
  assert.equal(blocks.filter(b=>b.opcode==='event_whenarduinobegin').length,expectedMode==='upload'?1:0);
  assert.equal(after.gui.project.programMode,expectedMode);
  for(const target of after.gui.project.targets) {
    for(const id of ['probe-hat','probe-broadcast','probe-menu']) assert.equal(Object.hasOwn(target.blocks,id),false,'old block key '+id);
    assert.equal(Object.hasOwn(target.broadcasts ?? {},'probe-message'),false,'old broadcast variable');
  }
  for(const id of oldModuleIds) assert.equal((after.gui.project.extensions ?? []).includes(id),false,'old module '+id);
  assert.equal(JSON.stringify(after.gui.code).includes('preserved manual draft'),false);
  assert.deepEqual(physicalCounts(),counts,'new project must not open or close session');
  return {entry,before,after,counts};
}
