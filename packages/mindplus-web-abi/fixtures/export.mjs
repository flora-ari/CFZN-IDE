import { writeFileSync } from 'node:fs';
import { dirname,join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { ids,load,Block,shadow,context,workspace } from '../test/helpers.mjs';
import { generateWorkspace } from '../index.mjs';
const root=dirname(fileURLToPath(import.meta.url)),records=[];
for(const id of [ids.uno,ids.fire]){
  const {handle}=await load(id),blocks=handle.definition.categories.flatMap(c=>c.blocks);
  const definition=blocks.find(x=>x.opcode&&x.arguments?.STRING&&x.arguments?.WAY&&x.arguments?.LINE);
  const fields=Object.fromEntries(Object.entries(definition.arguments).filter(([name])=>name!=='STRING').map(([name,arg])=>[name,arg.defaultValue]));
  const send=new Block(id+'_'+definition.opcode,{fields,inputs:{STRING:shadow('CCraft controlled fixture')}});
  const result=generateWorkspace(context([handle]),workspace(new Block(id+'_start',{hat:true,next:send})),id);
  if(!result.ok)throw Error(JSON.stringify(result.diagnostics));
  const name=id===ids.uno?'uno-serial.ino':'firebeetle-serial.ino';writeFileSync(join(root,name),result.text);
  records.push({file:name,identity:handle.identity,bytes:Buffer.byteLength(result.text),sha256:createHash('sha256').update(result.text).digest('hex'),scope:'Actual fixed source generator and collector, controlled BlockLike graph; not GUI/native compilation'});
  await handle.dispose();
}
{
  const {handle:uno}=await load(ids.uno),{handle:sensor}=await load(ids.sensor);
  const body=new Block(ids.uno+'_arduino_set_digital',{fields:{PIN:'2',LEVEL:'HIGH'}}),hat=new Block(ids.sensor+'_whenVibration',{id:'event',hat:true,fields:{PIN:'2'},next:body});
  const result=generateWorkspace(context([uno,sensor]),workspace(new Block(ids.uno+'_start',{hat:true}),hat),'DFR0027 controlled');
  if(!result.ok)throw Error(JSON.stringify(result.diagnostics));writeFileSync(join(root,'dfr0027-event.ino'),result.text);
  records.push({file:'dfr0027-event.ino',identities:[uno.identity,sensor.identity],bytes:Buffer.byteLength(result.text),sha256:createHash('sha256').update(result.text).digest('hex'),scope:'Actual non-main source HAT, next body and full collector; native libraries unresolved'});
  await uno.dispose();await sensor.dispose();
}
writeFileSync(join(root,'results.json'),JSON.stringify({schemaVersion:1,records},null,2)+'\n');console.log(JSON.stringify(records));
