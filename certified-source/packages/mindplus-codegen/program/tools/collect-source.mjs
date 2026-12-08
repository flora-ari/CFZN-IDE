// Read/parse pinned evidence only; never import an original application module.
import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
const base = resolve(dirname(fileURLToPath(import.meta.url)), '..'), root = resolve(base, '../../..');
const ts = createRequire(import.meta.url)(resolve(root, 'apps/api/node_modules/typescript'));
const hash = b => createHash('sha256').update(b).digest('hex'), check = process.argv.includes('--check'), outputs = new Map();
const lock = JSON.parse(await fs.readFile(resolve(base, '../core/source-lock.json')));
const rendererPath = '.runtime/mindplus-sensor-20261207/shipped/dist__chunks__d499c0b3eabcd3c5bbad.chunk.js', rendererBytes = await fs.readFile(resolve(root, rendererPath));
if (hash(rendererBytes) !== lock.renderer.sha256)
    throw Error('Pinned renderer identity changed');
const renderer = rendererBytes.toString('utf8'), inventory = JSON.parse(await fs.readFile(resolve(root, '.runtime/mindplus-full-20261207/units.json')));
const coreBytes = await fs.readFile(resolve(base, '../core/manifest.json')), core = JSON.parse(coreBytes), wanted = new Set(core.classes.flatMap(c => c.methods.filter(m => m.scope === 'instance').map(m => m.name)));
const unitPath = '.runtime/mindplus-full-20261207/units/05c129626449724cf30e.js', unitBytes = await fs.readFile(resolve(root, unitPath)), unit = unitBytes.toString('utf8');
const entry = inventory.find(u => u.id === '05c129626449724cf30e');
if (!entry || hash(unitBytes) !== entry.sha256 || renderer.slice(entry.startUtf16, entry.startUtf16 + unit.length) !== unit)
    throw Error('Source definition provenance changed');
const sf = ts.createSourceFile(unitPath, '[' + unit + ']', ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), items = {};
const walk = (n, f) => { f(n); ts.forEachChild(n, c => walk(c, f)); };
const prop = (n, k) => n.properties?.find(p => p.name?.getText(sf).replace(/^['"]|['"]$/g, '') === k)?.initializer;
walk(sf, n => {
    if (!ts.isBinaryExpression(n) || !ts.isPropertyAccessExpression(n.left) || !wanted.has(n.left.name.text) || !n.left.expression.getText(sf).endsWith('Blockly.Blocks'))
        return;
    let descriptor;
    walk(n.right, x => { if (ts.isCallExpression(x) && ts.isPropertyAccessExpression(x.expression) && x.expression.name.text === 'jsonInit' && x.arguments[0] && ts.isObjectLiteralExpression(x.arguments[0]))
        descriptor = x.arguments[0]; });
    if (!descriptor)
        return;
    const args = [];
    for (let i = 0; i < 8; i++) {
        const array = prop(descriptor, 'args' + i);
        if (!array || !ts.isArrayLiteralExpression(array))
            continue;
        for (const arg of array.elements) {
            const name = prop(arg, 'name'), kind = prop(arg, 'type');
            if (!name || !kind || !ts.isStringLiteral(name) || !ts.isStringLiteral(kind))
                continue;
            let cppTypes = [];
            const cppCheck = prop(arg, 'dfCheck');
            if (cppCheck)
                walk(cppCheck, x => { if (ts.isBinaryExpression(x) && x.left.getText(sf).includes('Blockly.LanguageCpp'))
                    cppTypes = ts.isArrayLiteralExpression(x.right) ? x.right.elements.map(t => t.getText(sf).split('.').at(-1)) : [x.right.getText(sf).split('.').at(-1)]; });
            const options = prop(arg, 'options');
            args.push({ name: name.text, kind: kind.text, cppTypes, ...(options && ts.isArrayLiteralExpression(options) ? { values: options.elements.filter(ts.isArrayLiteralExpression).map(o => o.elements[1]?.text) } : {}) });
        }
    }
    items[n.left.name.text] = { args, descriptorSha256: hash(descriptor.getText(sf)) };
});
if (Object.keys(items).length !== 53 || wanted.size !== 54)
    throw Error('Core/definition count changed');
outputs.set('source-abi.mjs', '// Static source ABI; no Blockly implementation is loaded. See evidence/source-abi.json.\nexport const sourceAbi = ' + JSON.stringify(items, null, 2) + ';\n');
const conditional = core.classes.find(c => c.moduleId === 3036).methods.find(m => m.name === 'control_if_else_special');
outputs.set('evidence/source-abi.json', JSON.stringify({ schemaVersion: 1, source: { path: unitPath, sourcePath: entry.sourcePath, startUtf16: entry.startUtf16, moduleId: entry.moduleId, sha256: hash(unitBytes), realm: 'nested Blockly definitions (metadata only, not a generator require realm)' }, coreManifestSha256: hash(coreBytes), staticDefinitions: 53, coreInstanceMethods: 54, customRules: ['control_if_else_special count ABI from core3036', 'procedure custom_block/arguments bound from stable procedure IR'], dynamicConditional: { sourcePath: lock.renderer.sourcePath, realm: 'app/webpackJsonp', moduleId: 3036, body: conditional.body }, items }, null, 2) + '\n');
const methodPath = '.runtime/mindplus-sensor-20261207/modules/586-20773009.js', methodBytes = await fs.readFile(resolve(root, methodPath)), methodText = methodBytes.toString('utf8'), methodSf = ts.createSourceFile(methodPath, methodText, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
const formatNames = ['formatCodeInBraces', 'trimItem', 'formatArrCode'], recordNames = [...formatNames, 'init', 'getParameter', 'valueToCode', 'argumentParsing', 'addCode', 'addInclude', 'addVariable', 'addSetupMainTop', 'addUserCustomFunction', 'getUserCustomFunction', 'getVariableCode', 'getBoardSeries', 'getCodeId'], records = [], parts = [];
walk(methodSf, n => {
    if (!ts.isObjectLiteralExpression(n))
        return;
    const property = k => n.properties.find(p => p.name?.getText(methodSf) === k)?.initializer, key = property('key'), fn = property('value');
    if (!key || !ts.isStringLiteral(key) || !recordNames.includes(key.text) || !fn || !ts.isFunctionExpression(fn))
        return;
    const body = fn.body.getText(methodSf), at = renderer.indexOf(body, 20773027);
    if (at < 20773027 || at + body.length > 20878520)
        throw Error('Wrong context factory/realm');
    records.push({ name: key.text, sourcePath: lock.renderer.sourcePath, moduleId: 586, realm: 'app/webpackJsonp', startUtf16: at, endUtf16: at + body.length, bodySha256: hash(body) });
    if (formatNames.includes(key.text))
        parts.push(key.text + '(' + methodText.slice(fn.parameters.pos, fn.parameters.end) + ') ' + body);
});
if (records.length !== recordNames.length || parts.length !== 3)
    throw Error('Missing reviewed context method');
outputs.set('format.mjs', '// Reviewed pure formatter methods from original application module586. See evidence/source-methods.json.\nexport class SourceFormatter {\n' + parts.join('\n') + '\n}\n');
outputs.set('evidence/source-methods.json', JSON.stringify({ schemaVersion: 1, sourceUnit: { path: methodPath, sha256: hash(methodBytes) }, formatter: records.filter(r => formatNames.includes(r.name)), contextMethods: records.filter(r => !formatNames.includes(r.name)) }, null, 2) + '\n');
const boardStart = renderer.lastIndexOf('/* 585 */', 20773027), boardEnd = renderer.indexOf('/* 586 */', boardStart), boardSource = renderer.slice(boardStart, boardEnd), boardSf = ts.createSourceFile('board585.js', '[' + boardSource + ']', ts.ScriptTarget.Latest, true, ts.ScriptKind.JS), series = {};
walk(boardSf, n => { if (!ts.isVariableDeclaration(n) || !['unoSeries', 'microbitSeries', 'mpythonSeries', 'nanoSeries', 'leonardoSeries', 'mega2560Series'].includes(n.name.getText(boardSf)))
    return; let rhs = n.initializer; while (ts.isBinaryExpression(rhs))
    rhs = rhs.right; if (!ts.isArrayLiteralExpression(rhs) || rhs.elements.some(e => !ts.isStringLiteral(e)))
    throw Error('Unknown board series shape'); series[n.name.getText(boardSf)] = rhs.elements.map(e => e.text); });
if (Object.keys(series).length !== 6)
    throw Error('Board source closure incomplete');
outputs.set('evidence/semantics.json', JSON.stringify({ schemaVersion: 1, asar: lock.asar, renderer: { path: rendererPath, sha256: hash(rendererBytes) }, board585: { sourcePath: lock.renderer.sourcePath, realm: 'app/webpackJsonp', startUtf16: boardStart, endUtf16: boardEnd, sha256: hash(boardSource), series }, rules: { parameters: '586.getParameter: default code empty, conditional/logical missing inputs false/bool/codeType number; control_loop empty string.', precedence: '586.valueToCode: request ORDER_UNARY_POSTFIX=1; requested<=inner adds parentheses except equal 0/99.', sections: '586.addInclude/addSetupMainTop: first value wins; coverage explicitly replaces, including empty string.', globalNumber: '586.getVariableCode: volatile float; C3 fixed type is float and procedure-local/parameter type is float.', initializers: 'Original getVariableCode has declarations, not source workspace initial values. C3 IR explicitly defines initializers; graph adapter must not infer original runtime state from monitor values.', list: 'Source C++ ITEM ABI is STRING. Use explicit operator_numToString for numeric items. C3 list initializers only accept strings.', board: '586.init normalizes fireBeetleEsp32E to firebeetleesp32e; exact585 table contains mixed case, so its getBoardSeries result is null. esp32 is mpythonSeries and injects yield.', naming: 'C3 ccraft-symbol-id-naming-v1 replaces original naming only at the stable scope/ID facade. Saved display names/IDs remain unchanged.', numericTypeAbstraction: 'Fixed number is float; original UINT32_T/INT32_T/FLOAT dfCheck categories are retained in source-abi evidence and mapped to C3 number, BOOL to boolean, STRING to string.' }, contextMethods: records }, null, 2) + '\n');
for (const [path, text] of outputs) {
    const target = resolve(base, path);
    if (check) {
        if (hash(await fs.readFile(target)) !== hash(text))
            throw Error('Reproduction differs: ' + path);
    }
    else
        await fs.writeFile(target, text);
}
console.log(JSON.stringify({ mode: check ? 'check' : 'collect', staticDefinitions: 53, coreInstanceMethods: 54, contextMethods: records.length, sourceExecution: false, outputs: [...outputs.keys()] }));
