import {MindplusLinkClient,BridgeError,type BrowserSocket,type BridgeOperation} from '../index.mjs';
const client=new MindplusLinkClient({webSocketFactory:(url,protocols):BrowserSocket=>new WebSocket(url,protocols)});
async function usage() {
  await client.connect();
  const exists:boolean=await client.command('exists',{path:client.workspacePath('main.ino')});
  const op:BridgeOperation=await client.command('mkdir',{path:client.workspacePath('workspace'),options:{recursive:true}});
  await op.wait();
  await client.writeText(client.workspacePath('workspace','main.ino'),'// 中文🙂');
  const text:string=await client.readText(client.workspacePath('workspace','main.ino'));
  const process=await client.spawn({cmd:client.bridgeInfo!.paths.cli,args:[]});
  process.subscribe(e=>{if(e.method==='stdoutData')e.params.toUpperCase();});
  try {await process.wait();} catch(e){if(e instanceof BridgeError)await e.operation?.reconcile();}
  return {exists,text};
}
void usage;
