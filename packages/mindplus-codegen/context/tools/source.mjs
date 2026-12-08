import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
const base = path.resolve(import.meta.dirname, '..'), root = path.resolve(base, '../../..'), ts = createRequire(import.meta.url)(path.join(root, 'apps/api/node_modules/typescript')), hash = x => createHash('sha256').update(x).digest('hex');
const sourcePath = '.runtime/mindplus-sensor-20261207/modules/586-20773009.js', text = fs.readFileSync(path.join(root, sourcePath), 'utf8'), renderer = fs.readFileSync(path.join(root, '.runtime/mindplus-sensor-20261207/shipped/dist__chunks__d499c0b3eabcd3c5bbad.chunk.js'), 'utf8');
if (hash(renderer) !== '8474711b476369ea3b3ceec5e51df9f40930b88b40704f48632a22d50c2cb213')
    throw Error('Original renderer changed');
const sf = ts.createSourceFile(sourcePath, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), found = new Map(), walk = (n, f) => { f(n); ts.forEachChild(n, c => walk(c, f)); };
walk(sf, n => { if (!ts.isObjectLiteralExpression(n))
    return; const prop = k => n.properties.find(p => p.name?.getText(sf) === k)?.initializer, key = prop('key'), fn = prop('value'); if (key && ts.isStringLiteral(key) && fn && ts.isFunctionExpression(fn))
    found.set(key.text, fn); });
const names = ['addObject', 'addSetup', 'addSetupTop', 'addSetupMain', 'addSetupMainTop', 'addEvent', 'addFunction', 'addConstant', 'pushArray', 'getArray', 'removeRepeatArray', 'addInclude', 'addCode', 'getBoardName', 'getPin', 'getBoardSeries', 'addVariable', 'addUserCustomFunction', 'getUserCustomFunction', 'getFuncArgs', 'getSetupCode', 'getLoopCode', 'getCustomFuncCode', 'getEventFuncCode', 'getConstantFunctionCode', 'getIncludeCode', 'getDefineCode', 'getVariableCode', 'variableAlign', 'codeAlign', 'getFuncDeclarationCode', 'getThreadDeclarationCode', 'getThreadCode', 'getConstantCode', 'getObjectCode', 'getLableCode', 'prefixLines', 'getPromptsCode'];
const parts = [], records = [];
for (const name of names) {
    const fn = found.get(name);
    if (!fn || fn.name?.text !== name)
        throw Error('Missing/mismatched source method ' + name);
    const functionText = fn.getText(sf), at = renderer.indexOf(functionText, 20773027);
    if (at < 20773027 || at + functionText.length > 20878520)
        throw Error('Wrong source realm');
    parts.push(`Object.defineProperty(SourceMethods.prototype,${JSON.stringify(name)},{value:${functionText},writable:true,configurable:true});`);
    records.push({ name, sourcePath: 'dist/chunks/d499c0b3eabcd3c5bbad.chunk.js', moduleId: 586, startUtf16: at, endUtf16: at + functionText.length, functionSha256: hash(functionText), bodySha256: hash(fn.body.getText(sf)) });
}
const series = {};
for (const name of ['unoSeries', 'microbitSeries', 'mpythonSeries', 'nanoSeries', 'leonardoSeries', 'mega2560Series']) {
    const match = new RegExp('var ' + name + ' = exports\\.' + name + ' = (\\[[^\\n]+\\])').exec(renderer);
    if (!match)
        throw Error('Series source missing');
    const a = ts.createSourceFile('series.js', match[1], ts.ScriptTarget.Latest, true, ts.ScriptKind.JS).statements[0].expression;
    if (!ts.isArrayLiteralExpression(a) || a.elements.some(x => !ts.isStringLiteral(x)))
        throw Error('Nonliteral series');
    series[name] = a.elements.map(x => x.text);
}
const output = `// Original pure collector functions; no factory/Babel bootstrap is executed.\nconst _typeof2={default:value=>typeof value};\nconst _blockHat=${JSON.stringify(series)};\nexport class SourceMethods {}\n${parts.join('\n')}\n`;
const ownerMethods = ['init', 'finish'].map(name => { const fn = found.get(name), s = fn.getText(sf), at = renderer.indexOf(s, 20773027); return { name, startUtf16: at, endUtf16: at + s.length, functionSha256: hash(s), bodySha256: hash(fn.body.getText(sf)) }; });
const manifest = { schemaVersion: 1, sourcePath, sourceSha256: hash(text), rendererSha256: hash(renderer), realm: 'app/webpackJsonp', generatorSha256: hash(fs.readFileSync(import.meta.filename)), compatibility: 'Modern typeof shim replaces only Babel typeof helper; original collector functions retained.', methods: records, ownerMethods, series, outputSha256: hash(output), initEvidence: { ChartWidgetID: 1, mqttEventIndex: { Topic_0: 0, Topic_1: 0, Topic_2: 0, Topic_3: 0, Topic_4: 0 } } };
for (const [p, s] of [['source-methods.mjs', output], ['source-manifest.json', JSON.stringify(manifest, null, 2) + '\n']])
    if (process.argv.includes('--check')) {
        if (hash(fs.readFileSync(path.join(base, p))) !== hash(s))
            throw Error('Output differs ' + p);
    }
    else
        fs.writeFileSync(path.join(base, p), s);
console.log(JSON.stringify({ methods: records.length, sourceExecution: false, mode: process.argv.includes('--check') ? 'check' : 'generate' }));
