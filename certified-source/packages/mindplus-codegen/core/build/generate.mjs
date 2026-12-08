// Only parse trusted, pinned source. Never evaluate an original factory/bootstrap.
import fs from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url)), directory = resolve(here, '..'), root = resolve(directory, '../../..');
const require = createRequire(import.meta.url);
const ts = require(resolve(root, 'apps/api/node_modules/typescript'));
const sha = data => createHash('sha256').update(data).digest('hex');
const check = process.argv.includes('--check');
if (process.argv.slice(2).some(value => value !== '--check')) throw new Error('Only --check is supported. Pinned paths are in source-lock.json.');
const lock = JSON.parse(await fs.readFile(resolve(directory, 'source-lock.json')));
const read = path => fs.readFile(resolve(root, path));
function same(actual, expected, label) { if (actual !== expected) throw new Error(`${label}: expected ${expected}, found ${actual}`); }
const asarHash = createHash('sha256');
for await (const part of createReadStream(lock.asar.path)) asarHash.update(part);
same(asarHash.digest('hex'), lock.asar.sha256, 'ASAR identity');
const handle = await fs.open(lock.asar.path, 'r');
let renderer, notices;
try {
  const head = Buffer.alloc(16); await handle.read(head, 0, 16, 0);
  const bytes = Buffer.alloc(head.readUInt32LE(12)); await handle.read(bytes, 0, bytes.length, 16);
  const header = JSON.parse(bytes);
  async function member(path) {
    const entry = path.split('/').reduce((tree, key) => tree.files[key], header);
    if (entry.unpacked || !Number.isSafeInteger(Number(entry.size))) throw new Error('Unexpected ASAR member');
    const bytes = Buffer.alloc(Number(entry.size));
    const { bytesRead } = await handle.read(bytes, 0, bytes.length, 8 + head.readUInt32LE(4) + Number(entry.offset));
    same(bytesRead, bytes.length, path + ' read'); return bytes;
  }
  const rendererBytes = await member(lock.renderer.sourcePath);
  same(sha(rendererBytes), lock.renderer.sha256, 'Original renderer');
  renderer = rendererBytes.toString('utf8'); // No AST of the 60 MB application.
  notices = await Promise.all(lock.notices.map(async item => {
    const bytes = await member(item.sourcePath); same(sha(bytes), item.sha256, 'Notice ' + item.sourcePath);
    return [item.outputPath, bytes];
  }));
} finally { await handle.close(); }

const globals = new Set(['Object', 'Number', 'String', 'Math', 'Array', 'isNaN', 'parseInt', 'undefined']);
const outputs = new Map(), classes = [], catalog = {};
const walk = (node, visit) => { visit(node); ts.forEachChild(node, child => walk(child, visit)); };
const named = (object, key) => object.properties.find(p => p.name && p.name.getText().replace(/^['"]|['"]$/g, '') === key)?.initializer;
function reference(node) {
  const p = node.parent;
  if (ts.isPropertyAccessExpression(p) && p.name === node) return false;
  if ((ts.isPropertyAssignment(p) || ts.isMethodDeclaration(p)) && p.name === node) return false;
  if ((ts.isVariableDeclaration(p) || ts.isParameter(p) || ts.isFunctionExpression(p) || ts.isFunctionDeclaration(p)) && p.name === node) return false;
  return true;
}
function proof(fn, className, checker) {
  const free = new Set(), contextMethods = new Set(), contextProperties = new Set(), staticCalls = new Set();
  walk(fn.body, node => {
    if (ts.isIdentifier(node) && reference(node)) {
      const symbol = checker.getSymbolAtLocation(node), declarations = symbol?.declarations || [];
      if (!declarations.some(d => d.pos >= fn.pos && d.end <= fn.end)) {
        if (!globals.has(node.text) && node.text !== className) throw new Error(`${className}.${fn.name?.text}: unexpected free identifier ${node.text}`);
        free.add(node.text);
      }
    }
    if (ts.isPropertyAccessExpression(node)) {
      const receiver = node.expression.getText();
      if (receiver === 'this' || receiver === 'self') {
        const called = ts.isCallExpression(node.parent) && node.parent.expression === node;
        (called ? contextMethods : contextProperties).add(node.name.text);
      }
      if (receiver === className) staticCalls.add(node.name.text);
    }
  });
  return { allowedFreeIdentifiers: [...free].sort(), contextMethods: [...contextMethods].sort(), contextProperties: [...contextProperties].sort(), staticCalls: [...staticCalls].sort() };
}

for (const unit of lock.units) {
  const bytes = await read(unit.extractedPath), source = bytes.toString('utf8');
  same(sha(bytes), unit.extractedSha256, unit.family + ' extracted unit');
  same(renderer.slice(unit.startUtf16, unit.startUtf16 + source.length), source, unit.family + ' exact original source slice');
  // The source unit is a factory followed by a comma. An inert array wrapper makes it parsable.
  const virtualPath = resolve(directory, `build/${unit.family}.source.js`).replaceAll('\\', '/'), text = '[' + source + ']';
  const sf = ts.createSourceFile(virtualPath, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  if (sf.parseDiagnostics.length) throw new Error('Unparsable pinned source ' + unit.family);
  const host = ts.createCompilerHost({ allowJs: true, noLib: true, noResolve: true });
  host.getSourceFile = path => path === virtualPath ? sf : undefined;
  host.fileExists = path => path === virtualPath; host.readFile = path => path === virtualPath ? text : undefined;
  const program = ts.createProgram([virtualPath], { allowJs: true, noLib: true, noResolve: true }, host), checker = program.getTypeChecker();
  let factory = sf.statements[0].expression.elements[0]; while (ts.isParenthesizedExpression(factory)) factory = factory.expression;
  same(sha(factory.getText(sf)), unit.factorySha256, unit.family + ' factory');
  const constructors = [];
  walk(factory, node => { if (ts.isFunctionDeclaration(node) && node.name?.text === unit.className) constructors.push(node); });
  same(constructors.length, 1, 'Unique original constructor');
  const constructor = constructors[0], statement = constructor.body.statements[0];
  same(constructor.parameters.length, 0, 'Empty original constructor parameters');
  same(constructor.body.statements.length, 1, 'Constructor only contains Babel class check');
  if (!ts.isExpressionStatement(statement) || !ts.isCallExpression(statement.expression) ||
    statement.expression.expression.getText(sf) !== '(0, _classCallCheck2.default)' ||
    statement.expression.arguments.length !== 2 || statement.expression.arguments[0].kind !== ts.SyntaxKind.ThisKeyword ||
    statement.expression.arguments[1].getText(sf) !== unit.className) throw new Error('Original constructor has behavior beyond Babel class check');
  const createCalls = [];
  walk(factory, node => {
    if (ts.isCallExpression(node) && node.arguments[0]?.getText(sf) === unit.className && /_createClass2\.default/.test(node.expression.getText(sf))) createCalls.push(node);
  });
  same(createCalls.length, 1, 'Unique class descriptor call');
  const call = createCalls[0], descriptors = [], names = new Set();
  for (const [position, scope] of [[1, 'instance'], [2, 'static']]) {
    const array = call.arguments[position]; if (!array) continue;
    if (!ts.isArrayLiteralExpression(array)) throw new Error('Nonliteral class descriptors');
    for (const descriptor of array.elements) {
      if (!ts.isObjectLiteralExpression(descriptor) || descriptor.properties.length !== 2) throw new Error('Unexpected descriptor shape');
      const key = named(descriptor, 'key'), fn = named(descriptor, 'value');
      if (!key || !ts.isStringLiteral(key) || !fn || !ts.isFunctionExpression(fn) || !fn.body || fn.asteriskToken || fn.modifiers?.length) throw new Error('Unsupported method descriptor');
      if (names.has(scope + ':' + key.text)) throw new Error('Duplicate method'); names.add(scope + ':' + key.text);
      const params = text.slice(fn.parameters.pos, fn.parameters.end), body = fn.body.getText(sf), dependencyProof = proof(fn, unit.className, checker);
      if (dependencyProof.allowedFreeIdentifiers.includes(fn.name?.text) && fn.name.text !== unit.className) throw new Error('Named function recursion would change binding');
      const sourceMethod = `${scope === 'static' ? 'static ' : ''}${key.text}(${params}) ${body}`;
      const span = node => ({ startUtf16: unit.startUtf16 + node.getStart(sf) - 1, endUtf16: unit.startUtf16 + node.end - 1 });
      descriptors.push({ name: key.text, scope, originalFunctionName: fn.name?.text ?? null, descriptor: { ...span(descriptor), sha256: sha(descriptor.getText(sf)) },
        function: { ...span(fn), sha256: sha(fn.getText(sf)) }, body: { ...span(fn.body), sha256: sha(body) }, parametersSha256: sha(params),
        ...dependencyProof, sourceMethod });
    }
  }
  const utilReferences = [];
  walk(factory, node => { if (ts.isIdentifier(node) && node.text === '_util') utilReferences.push(node); });
  if ([3037, 3039].includes(unit.moduleId)) {
    same(utilReferences.length, 1, 'Unused util import count');
    if (!ts.isVariableDeclaration(utilReferences[0].parent) || !/191/.test(utilReferences[0].parent.initializer.getText(sf))) throw new Error('util191 is not solely the known import');
  } else same(utilReferences.length, 0, 'Unexpected util binding');
  function requirements(method, seen = new Set()) {
    const identity = method.scope + ':' + method.name; if (seen.has(identity)) return { methods: [], properties: [] }; seen.add(identity);
    const methods = new Set(method.contextMethods), properties = new Set(method.contextProperties);
    for (const name of method.staticCalls) {
      const target = descriptors.find(m => m.scope === 'static' && m.name === name);
      if (!target) throw new Error('Missing static dependency ' + name);
      const nested = requirements(target, seen); nested.methods.forEach(v => methods.add(v)); nested.properties.forEach(v => properties.add(v));
    }
    return { methods: [...methods].sort(), properties: [...properties].sort() };
  }
  catalog[unit.family] = { className: unit.className, instance: {}, static: {} };
  for (const descriptor of descriptors) catalog[unit.family][descriptor.scope][descriptor.name] = requirements(descriptor);
  const outputPath = `generated/${unit.family}.mjs`;
  const output = `// Generated from pinned MindPlus ${unit.moduleId}; see manifest.json and NOTICE.md.\n// Method bodies and parameter text are preserved verbatim. No original factory is executed.\nexport class ${unit.className} {\n${descriptors.map(m => m.sourceMethod).join('\n\n')}\n}\n`;
  const outSf = ts.createSourceFile(outputPath, output, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  if (outSf.parseDiagnostics.length) throw new Error('Invalid native class output');
  const methods = outSf.statements.at(-1).members;
  same(methods.length, descriptors.length, 'Output method count');
  methods.forEach((method, i) => {
    same(sha(method.body.getText(outSf)), descriptors[i].body.sha256, 'Verbatim output body');
    same(sha(output.slice(method.parameters.pos, method.parameters.end)), descriptors[i].parametersSha256, 'Verbatim output parameters');
    same(method.modifiers?.some(m => m.kind === ts.SyntaxKind.StaticKeyword) ?? false, descriptors[i].scope === 'static', 'Static position');
  });
  outputs.set(outputPath, Buffer.from(output));
  classes.push({ ...unit, outputPath, outputSha256: sha(output), constructorRemoval: { startUtf16: unit.startUtf16 + constructor.getStart(sf) - 1,
    endUtf16: unit.startUtf16 + constructor.end - 1, sha256: sha(constructor.getText(sf)), proof: 'Zero parameters; sole statement is Babel classCallCheck(this, originalClass)' },
    methods: descriptors.map(({ sourceMethod, ...evidence }) => evidence),
    transformations: ['Extract only descriptor value functions from the unique class call', 'Emit native class method header with identical parameter text and body', 'Discard factory/Babel constructor/import/export wrappers', ...(utilReferences.length ? ['Discard util191 import only after proving the binding has no references'] : [])] });
}
const catalogText = `// Generated context requirements; static dependencies are included transitively.\nconst freeze = value => { if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };\nexport const methodCatalog = freeze(${JSON.stringify(catalog, null, 2)});\n`;
outputs.set('generated/catalog.mjs', Buffer.from(catalogText));
for (const [path, bytes] of notices) outputs.set(path, bytes);
const manifest = { schemaVersion: 1, component: '@ccraft/mindplus-codegen-core', sourceLockSha256: sha(await fs.readFile(resolve(directory, 'source-lock.json'))),
  generatorSha256: sha(await fs.readFile(fileURLToPath(import.meta.url))), provenance: { asar: lock.asar, renderer: lock.renderer, realm: 'app/webpackJsonp', package: lock.package, notices: lock.notices },
  allowedGlobals: [...globals].sort(), classes, outputs: [...outputs].map(([path, bytes]) => ({ path, sizeBytes: bytes.length, sha256: sha(bytes) })),
  limits: 'Local method generation only; no GUI, full program context, compiler or hardware certification.' };
outputs.set('manifest.json', Buffer.from(JSON.stringify(manifest, null, 2) + '\n'));
for (const [path, bytes] of outputs) {
  const target = resolve(directory, path);
  if (check) same(sha(await fs.readFile(target)), sha(bytes), 'Reproducible output ' + path);
  else await fs.writeFile(target, bytes);
}
console.log(JSON.stringify({ mode: check ? 'check' : 'generate', classes: classes.length, methods: classes.reduce((n, c) => n + c.methods.length, 0), manifestSha256: sha(outputs.get('manifest.json')), factoryExecution: false }));
