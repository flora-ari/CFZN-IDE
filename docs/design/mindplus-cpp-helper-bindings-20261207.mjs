// Static evidence only: parse three pinned helpers, never execute a shipped factory or project.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ts = createRequire(import.meta.url)(path.join(root, 'apps/api/node_modules/typescript'));
const hash = value => createHash('sha256').update(value).digest('hex');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file)));
const auditPath = 'docs/design/mindplus-cpp-generator-closure-20261207.json', audit = read(auditPath);
const prefix = '.runtime/mindplus-full-20261207/v2/';
const units = read(prefix + 'units.json'), infos = read(prefix + 'getInfos-resolved-object.json');
const vm = read(prefix + 'registrations-realms.json'), cpp = read(prefix + 'generator-registrations.json').registries.find(x => x.language === 'cpp');
const filter = read(prefix + 'language-board-rules.json');
let checkedSpans = 0;
function span(source, record) { assert.equal(hash(source.slice(record.startUtf16, record.endUtf16)), record.sha256); checkedSpans++; return source.slice(record.startUtf16, record.endUtf16); }
function helperAST(source) {
    const file = ts.createSourceFile('helper.js', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
    assert.equal(file.parseDiagnostics.length, 0);
    const f = file.statements.find(ts.isFunctionDeclaration), bound = new Set([f.name.text, ...f.parameters.map(p => p.name.text)]), refs = [];
    function bindings(n) { if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name)) bound.add(n.name.text); ts.forEachChild(n, bindings); }
    bindings(f);
    let calls = 0, thisReferences = 0, allocations = 0;
    function visit(n) {
        if (ts.isCallExpression(n)) calls++;
        if (n.kind === ts.SyntaxKind.ThisKeyword) thisReferences++;
        if (ts.isNewExpression(n)) allocations++;
        if (ts.isIdentifier(n) && !(ts.isPropertyAccessExpression(n.parent) && n.parent.name === n)) refs.push(n.text);
        ts.forEachChild(n, visit);
    }
    visit(f);
    const free = [...new Set(refs.filter(x => !bound.has(x)))];
    assert.deepEqual(free, []); assert.equal(calls, 0); assert.equal(thisReferences, 0); assert.equal(allocations, 0);
    return { parameters: f.parameters.map(p => p.name.text), locals: [...bound], freeIdentifiers: free, calls, thisReferences, newExpressions: allocations, executesSource: false };
}
const selected = [['tel0157', 'strToCode'], ['bleKey', 'getKey'], ['dfr0999', 'getSCI']].map(([id, name]) => {
    const row = audit.rows.find(x => x.id === id), unit = units.find(x => x.sourcePath === row.provider.sourcePath && x.startUtf16 === 0);
    const source = fs.readFileSync(path.join(root, prefix, unit.extractedFile), 'utf8'); assert.equal(hash(source), row.provider.sourceSha256);
    const binding = audit.bindingGraph.find(b => b.sourcePath === row.provider.sourcePath && b.moduleId === row.provider.moduleId && b.name === name);
    const helper = span(source, binding), proof = helperAST(helper);
    assert.deepEqual(binding.dependencies, []); assert.deepEqual(binding.writes, []); assert.deepEqual(binding.nonDeterministicCalls, []);
    const constructors = row.constructors.map(c => { span(source, c); assert.equal(c.onlyBabelClassCheck, true); return c; });
    const methods = row.methods.map(m => {
        span(source, m.function); span(source, m.body); span(source, m.descriptor);
        const text = source.slice(m.function.startUtf16, m.function.endUtf16);
        return { name: m.name, scope: m.scope, kind: m.kind, function: m.function, body: m.body, descriptor: m.descriptor, parameters: m.parameterNames,
            argumentCodes: [...new Set([...text.matchAll(/parameter\.([A-Za-z_]\w*)\.code/g)].map(m => m[1]))],
            freeBindings: m.freeBindings, contextMethods: m.contextMethods, contextProperties: m.contextProperties,
            libraries: m.libraries, rawReturn: m.returnsValue ? 'see-source' : 'undefined', channel: m.hasAddCode ? 'original-addCode-string' : 'side-effects-only' };
    });
    const info = infos.find(x => x.namespace === id), infoUnit = units.find(x => x.id === info.unitId), infoSource = fs.readFileSync(path.join(root, prefix, infoUnit.extractedFile), 'utf8'); assert.equal(hash(infoSource), infoUnit.sha256);
    const menus = [...infoSource.matchAll(/var (DATE|DATA|FUNCKEY|KEY|KEYMEDIA|OBJ|VOU|PORT|SWITCH) = \{[^}]+\};/g)].map(m => ({ name: m[1], startUtf16: m.index, endUtf16: m.index + m[0].length, sha256: hash(m[0]), source: m[0] }));
    return { id, provider: row.provider, constructors, helper: { ...binding, source: helper, ast: proof }, methods,
        vmRegistration: vm.bindings.find(x => x.registrationId === id), cppRegistration: cpp.bindings.find(x => x.id === id),
        getInfo: { ...info, sourceSha256: infoUnit.sha256, functionSha256: hash(infoSource.slice(info.functionStartUtf16, info.functionEndUtf16)) },
        menus, specials: filter.rules.filter(r => r.unitId === info.unitId), state: { mutableModuleState: [], instanceState: [], generatedStateOwner: 'one SourceContext per generation; original keyed first-write/coverage/arrays' } };
});
const packages = ['DFRobot_GNSS', 'ESP32-BLE-Keyboard', 'DFRobot_RP2040_SUAB'].map(name => {
    const directory = 'D:/Mind+/Arduino/libraries/' + name, files = [];
    function walk(dir) { for (const entry of fs.readdirSync(dir, { withFileTypes: true })) { const f = path.join(dir, entry.name); if (entry.isDirectory()) walk(f); else { const b = fs.readFileSync(f), source = b.toString('utf8'); files.push({ path: path.relative(directory, f).replaceAll('\\', '/'), sizeBytes: b.length, sha256: hash(b), includes: /\.(h|cpp)$/.test(f) ? [...source.matchAll(/^\s*#include\s*[<"]([^>"]+)[>"]/gm)].map(m => m[1]) : [] }); } } }
    walk(directory); files.sort((a,b) => a.path.localeCompare(b.path, 'en'));
    const localHeaders = new Set(files.map(f => path.basename(f.path)));
    return { directory, files, contentIdentitySha256: hash(JSON.stringify(files.map(f => [f.path, f.sha256]))), config: JSON.parse(fs.readFileSync(path.join(directory, 'config.json'))),
        version: null, externalIncludes: [...new Set(files.flatMap(f => f.includes).filter(f => !localHeaders.has(f)))],
        status: 'local-sources-locked-not-published-or-native-qualified' };
});
const gaps = {
    iobox: 'maqueen instance/static delegates → app1211 → microbit421; delegated receiver/board and native libraries not yet extracted/qualified.',
    microIoT: 'font265→2946 Buffer/document plus esp607 and obloq608; per-export closure and adapters/native resources not closed.',
    microIoTCloud: 'font265→2946 Buffer/document plus esp607; per-export closure and board/native resources not closed.',
    microNaturalScience: 'microIot instance → app1208; inherits font/esp/obloq graph, not merely local wrapper.',
    pinpongBread: 'font265 selected exports; Buffer/document/font data boundary unresolved.',
    xiamiboard: 'font265 selected exports; Buffer/document/font data boundary unresolved.',
    arduinoCosmoPlus: 'local colorConversion/getCross helpers must be independently AST-extracted and method ABI/native board joins verified; direct no-dependency audit alone is not a component.',
    arduinonano: 'Uno264 delegate instance; preserve receiver and source-board branches; controlled full program/native mapping absent.',
    leonardo: 'Uno264 instance/static import delegates; receiver and board/native mapping absent.',
    telloesp32: 'Uno264 static calls plus local iterator helper→unsupportedIterableToArray→arrayLikeToArray chain; iteration semantics and board/native joins absent.',
    mega2560: 'Uno264 instance/static import delegates; receiver and board/native mapping absent.',
    firebeetleesp32: 'Uno264 static import; source legacy board versus host identity and native pin/serial ABI absent.',
    fireBeetleEsp32E: 'Uno264 static import; mixed-case source identity, board branches and native profile ABI absent.',
    esp8266: 'Uno264 static import; ESP8266 runtime/header/pin/serial qualification absent.',
    esp32s3bit: 'Uno264 static import; S3 source board/pins and native runtime qualification absent.',
    maxbot: 'microbit421 delegate instance→Uno264; receiver/board/native resource qualification absent.',
    maqueen: 'microbit421 delegate→Uno264 plus local colorConversion; full selected-method closure not extracted/qualified.',
    romeo: 'Uno264 and UnoR3 1212 delegate instances; 1212 transitive font265, mp609, microbit421 graph not closed.',
    max: 'Uno264 import and source Math branches; selected-method/native profile proof absent.',
    arduinounor3: 'Uno264/mp609/microbit421/font265 imports and Uno instance; selected-method/transitive closure including environment font adapter absent.',
    motucamera: 'uninitialized module variable serial has seven recorded writes; generated UART symbol requires per-generation state factory and read-before-init behavior, not a physical COM handle.',
    sen0117: 'mp609 static import; selected native serial helper ABI and board/library qualification absent.',
    tel0094: 'mp609 static import; selected native serial helper ABI and board/library qualification absent.',
    oled: 'font265 exports, Buffer/document/font payloads; no empty DOM substitute or whole-provider approval.',
    matrix8_8: 'microbit421 static import→Uno264; selected-method receiver/native resources absent.',
    rgbEmotion8_16: 'maxrob1213 static import→Uno264; selected-method/board/native resources absent.',
    softSerialport: 'Uno264 static import; SoftwareSerial runtime and selected source pin/serial semantics absent.',
    mqtt: 'getClientId helper uses Math.random plus method-level random; deterministic/replay policy and per-generation event/topic state/IR absent.'
};
const remaining = audit.rows.filter(r => r.group === 'module-or-constructor-review' && !selected.some(s => s.id === r.id)).map(r => {
    assert.ok(gaps[r.id], r.id);
    const bindings = [...new Set(r.methods.flatMap(m => m.freeBindings.map(b => b.bindingId).filter(Boolean)))].map(id => audit.bindingGraph.find(b => b.id === id));
    return { id: r.id, provider: r.provider, constructors: r.constructors, methods: r.methods.length, directBindings: bindings,
        importProviders: [...new Set(bindings.map(b => b.requiredModuleId).filter(x => x !== undefined))].map(id => audit.importProviders.find(p => p.moduleId === id)),
        nativeHeaders: [...new Set(r.methods.flatMap(m => m.libraries.map(l => l.literalCode).filter(Boolean)))], gap: gaps[r.id], status: 'not-implemented; direct-graph-only-not-transitive-closure' };
});
assert.equal(remaining.length, 28);
const abiPath = '.runtime/mindplus-sensor-20261207/modules/586-20773009.js', abiSource = fs.readFileSync(path.join(root, abiPath), 'utf8');
const abiStart = abiSource.indexOf('function valueToCode(');
assert.ok(abiStart > 0);
const abiParsed = ts.createSourceFile('valueToCode.js', abiSource.slice(abiStart), ts.ScriptTarget.Latest, true, ts.ScriptKind.JS).statements[0];
assert.ok(ts.isFunctionDeclaration(abiParsed));
const abiFunction = abiSource.slice(abiStart, abiStart + abiParsed.end);
assert.equal(ts.createSourceFile('valueToCode.js', abiFunction, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS).parseDiagnostics.length, 0);
const result = { schemaVersion: 1, status: 'static-contract-proposal-no-product-or-candidate-edits', sourceAudit: { path: auditPath, sha256: hash(fs.readFileSync(path.join(root,auditPath))) },
    counts: { selectedClasses: 3, selectedMethods: selected.reduce((n,s)=>n+s.methods.length,0), pureHelpers: 3, checkedSourceSpans: checkedSpans, remainingComplexClasses: 28 },
    selected, nativePackages: packages, remaining,
    sourceValueABI: { path: abiPath, fileSha256: hash(abiSource), startUtf16: abiStart, endUtf16: abiStart + abiParsed.end, functionSha256: hash(abiFunction), source: abiFunction,
        basis: 'Original tuple branch handles precedence; original string branch passes through without invented order. Parsed only, not executed.' },
    boundary: { sourceExecuted: false, factoriesExecuted: false, nativeCompile: false, servicesOrHardware: false, fullCompatibilityClaimed: false } };
const target = path.join(root, 'docs/design/mindplus-cpp-helper-bindings-20261207.json'); fs.writeFileSync(target, JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({ path: target, sha256: hash(fs.readFileSync(target)), counts: result.counts, nativePackages: packages.map(p=>({directory:p.directory,files:p.files.length,sha256:p.contentIdentitySha256})) },null,2));
