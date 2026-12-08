import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { CatalogSource, catalogSha256, catalogUrl } from '../src/extensions/mindplus-web/catalog-source.ts';
import { compareCardVersion, compareHookVersion, supportsPlatform, supportsBoard, mergeVariants, chooseCardVersion, selectPageKind, orderGroups, versionToken, groupToken, filterStatus, filterTags, selectTags, searchGroups, exactProjectVersion, originalPage } from '../src/extensions/mindplus-web/selector.ts';
import type { BoardContext, CatalogIndex, ObjectRef, Variant, RawCatalogEntry } from '../src/extensions/mindplus-web/types.ts';

const resourceRoot = new URL('../../../packages/mindplus-web-resources/', import.meta.url);
const indexBytes = readFileSync(new URL(`catalog/${catalogSha256}/index.json`, resourceRoot));
const index = JSON.parse(indexBytes.toString()) as CatalogIndex;
const content = (path: string) => path === catalogUrl ? indexBytes : readFileSync(new URL(path.replace('/mindplus-web/', ''), resourceRoot));
const calls: string[] = [];
const reader = () => new CatalogSource(async input => { const path = String(input); calls.push(path); return new Response(content(path)); });
const platform = { os: 'windows', arch: 'x64' };
const variant = (id: string, version = '0.0.1', raw: Partial<RawCatalogEntry> = {}, kind: 'device' | 'extension' = 'extension'): Variant => ({ key: { mode: 'upload', kind, resourceId: `${kind === 'device' ? 'dev' : 'ext'}-DFRobot-${id}@${version}` }, group: { mode: 'upload', kind, author: 'DFRobot', id }, version, rawIndex: 0, source: null, raw: { author: 'DFRobot', id, version, ...raw } });
const board: BoardContext = { deviceId: 'dev-DFRobot-arduinoUno', version: '0.0.7', config: { author: 'DFRobot', id: 'arduinoUno', version: '0.0.7', boardConfig: { board: 'mindplus:avr:uno' } } };

test('default and injected browser fetch retain the global Window receiver for index and object requests',async()=>{
  const original=globalThis.fetch,requests:string[]=[];
  const windowFetch:typeof fetch=async function(this:unknown,input){
    if(this!==globalThis)throw new TypeError("Failed to execute 'fetch' on 'Window': Illegal invocation");
    requests.push(String(input));return new Response(content(String(input)));
  };
  try{
    globalThis.fetch=windowFetch;
    for(const source of[new CatalogSource(),new CatalogSource(windowFetch)]){
      const loaded=await source.load(),ref=loaded.sources[0]!.raw;
      assert.deepEqual(await source.bytes(ref),new Uint8Array(content(ref.path)));
    }
    assert.deepEqual(requests,[catalogUrl,index.sources[0]!.raw.path,catalogUrl,index.sources[0]!.raw.path]);
  }finally{globalThis.fetch=original;}
});

test('fixed reader preserves all real raw positions, supplied/null versions and source/config separation with no target execution', async () => {
  const source = reader(); const loaded = await source.load(); assert.equal(loaded.packages.length, 1059); assert.ok(Object.isFrozen(loaded.packages));
  for (const [mode, kind, expected] of [['upload','device',110],['upload','extension',801],['realtime','device',39],['realtime','extension',109]] as const) {
    const rows = await source.variants(mode, kind); assert.equal(rows.length, expected);
    rows.forEach((row, position) => { assert.equal(row.rawIndex, position); assert.equal(row.raw.version, row.version); assert.ok(Object.isFrozen(row.raw)); });
  }
  assert.equal(loaded.packages.filter(entry => entry.config === null && entry.main === null).length, 536);
  assert.equal(loaded.packages.filter(entry => entry.config !== null && entry.main !== null).length, 523);
  const entry = loaded.packages.find(entry => entry.mode === 'upload' && entry.id === 'arduinoUno' && entry.version === '0.0.7')!;
  const config = await source.config(entry); assert.equal(config.version, '0.0.7');
  const ref = entry.config!, before = calls.length;
  const a = await source.bytes(ref), b = await source.bytes(ref); a[0] = 0;
  assert.notEqual(a[0], b[0]); assert.equal(calls.length, before);
  await assert.rejects(source.bytes({ ...ref, sourceUrl: ref.sourceUrl + '?other=1' }), /来源地址/);
  await assert.rejects(source.bytes({ ...ref, path: '/outside' }), /路径/);
  await assert.rejects(source.config(loaded.packages.find(entry => entry.config === null)!), /历史版本/);
  assert.ok(!calls.some(path => /^https?:/.test(path)), 'only fixed same-origin paths are requested');
});

test('reader rejects actual corrupt bytes/size/UTF8, retries failures and prevents old-generation completion', async () => {
  const source = reader(), ref = index.sources[0]!.raw;
  let corrupt = true, requests = 0;
  const retry = new CatalogSource(async input => {
    requests++; const bytes = content(String(input));
    if (String(input) === ref.path && corrupt) { corrupt = false; const bad = Buffer.from(bytes); bad[0] ^= 1; return new Response(bad); }
    return new Response(bytes);
  });
  await assert.rejects(retry.bytes(ref), /SHA256/); await retry.bytes(ref); assert.equal(requests, 3, 'one cached index, failed object then retry');
  const short = new CatalogSource(async input => new Response(String(input) === catalogUrl ? indexBytes : content(String(input)).subarray(1)));
  await assert.rejects(short.bytes(ref), /大小/);
  const invalidIndex = new CatalogSource(async () => new Response(new Uint8Array([0xff]))); await assert.rejects(invalidIndex.load(), /SHA256/);
  // Fixed SHA is checked before parsing, so invalid UTF8 cannot get to JSON or be cached.
  let release!: (value: Response) => void;
  const changing = new CatalogSource(input => String(input) === catalogUrl ? new Promise<Response>(resolve => { release = resolve; }) : Promise.resolve(new Response(content(String(input)))));
  const old = changing.load(); changing.reset(); release(new Response(indexBytes)); await assert.rejects(old, /世代/);
  await source.load();
  let releaseObject!: (value: Response) => void;
  const objectRace = new CatalogSource(input => String(input) === catalogUrl ? Promise.resolve(new Response(indexBytes)) : new Promise<Response>(resolve => { releaseObject = resolve; }));
  await objectRace.load(); const pending = objectRace.bytes(ref);
  await new Promise(resolve => setTimeout(resolve, 0)); objectRace.reset(); releaseObject(new Response(content(ref.path))); await assert.rejects(pending, /世代/);
});

function originalExpression(file: string, name: string) {
  const code = readFileSync(new URL('../../../.runtime/mindplus-web-backend-20261207/modules/' + file, import.meta.url), 'utf8');
  const ast = ts.createSourceFile('original.js', '(' + code + ')', ts.ScriptTarget.Latest, true); let expression = '';
  const visit = (node: ts.Node) => { if (ts.isVariableDeclaration(node) && node.name.getText(ast) === name && node.initializer && ts.isArrowFunction(node.initializer)) expression = node.initializer.getText(ast); ts.forEachChild(node, visit); }; visit(ast);
  assert.ok(expression); return new Function('return (' + expression + ')')() as (a: string, b: string) => number;
}
test('both comparators equal their exact original pure expressions on malformed/missing/prerelease/extra segments', () => {
  const hook = originalExpression('upload-72-200098.js', 'o'), card = originalExpression('upload-57-161445.js', 'd');
  const values = ['0', '1', '1.0', '1.0.0', '1.0.1', '1.2.3.4', '1.2.3.5', '1.x.9', '2..1', '1.0.0-beta', '1.0.1+build', '', 'a', '01.02.03'];
  for (const a of values) for (const b of values) { assert.equal(compareHookVersion(a, b), hook(a, b), '72 ' + a + '/' + b); assert.equal(compareCardVersion(a, b), card(a, b), '57 ' + a + '/' + b); }
  assert.notEqual(compareHookVersion('1.2.3.4', '1.2.3.5'), compareCardVersion('1.2.3.4', '1.2.3.5'));
});

test('real two-mode grouping matches observed 23/376/15/32, with 18 distinct realtime stage resource candidates', async () => {
  const source = reader();
  for (const [mode, devices, extensions] of [['upload',23,376],['realtime',15,32]] as const) {
    const d = mergeVariants([], [], await source.variants(mode, 'device'), platform), e = mergeVariants([], [], await source.variants(mode, 'extension'), platform);
    assert.equal(selectPageKind(d, 'device').length, devices);
    assert.equal(selectPageKind(e, 'extension').length, extensions);
    if (mode === 'realtime') assert.equal(selectPageKind(e, 'stage').length, 18);
  }
  assert.equal(supportsPlatform(undefined, platform), false);
  assert.equal(supportsPlatform(['web'], platform), false, 'remote device filter is not a generic web tag');
  assert.equal(supportsPlatform(['windows-x86'], platform), true); assert.equal(supportsPlatform(['win'], {os:'harmony',arch:'arm'}), true);
});

test('merge precedence owns immutable raw values and card priority uses actual download/load facts, never static supply', () => {
  const builtin = variant('A','0.0.1',{description:{en:'builtin'}}), local = variant('A','0.0.1',{description:{en:'local'}});
  const remote = [variant('A','0.0.1',{description:{en:'remote'}}), variant('A','0.0.2'), variant('A','0.0.3')];
  const [group] = mergeVariants([builtin],[local],remote,platform); assert.ok(group);
  assert.deepEqual(group.versions[0]!.raw.description, {en:'local'}); assert.ok(Object.isFrozen(group.versions[0]!.raw));
  assert.equal(local.raw.description && (local.raw.description as any).en,'local'); assert.equal(Object.isFrozen(local.raw),false, 'caller input is not mutated/frozen');
  const [old, middle, latest] = group.versions, tokens = (items: Variant[]) => new Set(items.map(item => versionToken(item.key)));
  assert.equal(chooseCardVersion(group,{supplied:tokens([old!])},board),latest);
  assert.equal(chooseCardVersion(group,{downloaded:tokens([old!])},board),old);
  assert.equal(chooseCardVersion(group,{test:tokens([middle!]),downloaded:tokens([old!])},board),middle);
  assert.equal(chooseCardVersion(group,{loaded:tokens([old!,middle!]),test:tokens([latest!])},board),middle,'last loaded in numeric order');
  assert.equal(chooseCardVersion(group,{pendingDownloads:tokens([old!,latest!]),loaded:tokens([middle!])},board),old,'first pending wins');
  assert.equal(exactProjectVersion([group],old!.key),old);
  assert.throws(()=>exactProjectVersion([group],{...old!.key,resourceId:'ext-DFRobot-A@9.9.9'}),/精确资源版本/);
});

test('current-board range rules retain original slicing, runtime gate and architecture precedence', () => {
  const raw = variant('A').raw;
  assert.equal(supportsBoard(raw,null,'upload'),false); assert.equal(supportsBoard({...raw,isSupportStage:true},null,'realtime'),true);
  assert.equal(supportsBoard({...raw,meta:{runtimeVersion:'1.0.0'}},board,'upload'),false);
  assert.equal(supportsBoard({...raw,supportArch:['mindplus:avr'],supportDevices:{bad:'*'}},board,'upload'),true);
  assert.equal(supportsBoard({...raw,supportArch:[],supportDevices:{[board.deviceId]:'*'}},board,'upload'),false);
  assert.equal(supportsBoard({...raw,supportDevices:{[board.deviceId]:'^0.0.3'}},board,'upload'),true);
  assert.equal(supportsBoard({...raw,supportDevices:{[board.deviceId]:'~0.0.3'}},board,'upload'),true);
  assert.equal(supportsBoard({...raw,supportDevices:{[board.deviceId]:'>=0.0.1'}},board,'upload'),false,'157.A is not generic semver or module72.a');
});

test('filters require one version for all statuses, search every version, and retain category AND/OR and original sorting', () => {
  const a1=variant('A','0.0.1',{name:{en:'old hidden title'},sku:'ABC-123'}), a2=variant('A','0.0.2'), b=variant('B'), c=variant('C');
  const groups=mergeVariants([],[],[a1,a2,b,c],platform), a=groups[0]!;
  const facts={loaded:new Set([versionToken(a1.key)]),downloaded:new Set([versionToken(a2.key)]),test:new Set([versionToken(c.key)])};
  assert.equal(filterStatus(groups,['isLoaded','isDownloaded'],facts,board).length,0);
  assert.equal(searchGroups(groups,'hidden')[0]!.key.id,'A'); assert.equal(searchGroups(groups,'abc-123')[0]!.key.id,'A');
  const tags={'ext-DFRobot-A':{weights:1,type:['sensor'],level:['simple']},'ext-DFRobot-B':{weights:80,type:['function'],level:['simple']}};
  assert.deepEqual(orderGroups(groups,tags,facts,(x,y)=>x<y?-1:x>y?1:0).map(group=>group.key.id),['C','B','A']);
  assert.deepEqual(filterTags(groups,{type:{checkbox:true,values:['sensor','other']},level:{checkbox:false,values:['simple']}},tags).map(group=>group.key.id),['A']);
  assert.equal(filterTags(groups,{level:{checkbox:false,values:['simple','other']}},tags).length,0);
  assert.equal(selectTags({type:{checkbox:true,values:['1','2','3','4','5']}},'level',{checkbox:false,values:['a']}),null);
  assert.ok(selectTags({type:{checkbox:true,values:['1','2','3','4','5']}},'type',{checkbox:true,values:['1']}));
  assert.equal(originalPage(Array.from({length:50},(_,i)=>i),2).length,24);
  assert.equal(groupToken(a.key),groupToken(a2.group));
});

test('R3 covers are pinned images outside JSON/code paths and R2 code metadata remains exact',async()=>{
  const source=reader(),loaded=await source.load();assert.equal(loaded.packages.filter(item=>item.cover).length,523);
  const cover=loaded.packages.find(item=>item.cover?.mediaType==='image/jpeg')!.cover!;
  assert.equal(cover.path,`/mindplus-web/objects/${cover.sha256}/asset.jpg`);const bytes=await source.bytes(cover);assert.equal(bytes[0],0xff);assert.equal(bytes[1],0xd8);
  await assert.rejects(source.json(cover),/不是 JSON/);await assert.rejects(source.bytes({...cover,mediaType:'application/javascript'}),/路径/);await assert.rejects(source.bytes({...cover,sourceUrl:cover.sourceUrl+'?changed'}),/来源地址/);
  const old=JSON.parse(readFileSync(new URL('catalog/7590e2f592be079b2098e851c0912d46575f2aad83434d2a14cff330ccecb79b/index.json',resourceRoot),'utf8'))as CatalogIndex;
  assert.deepEqual(loaded.packages.map(({cover,...rest})=>rest),old.packages.map(({cover,...rest})=>rest));
});
