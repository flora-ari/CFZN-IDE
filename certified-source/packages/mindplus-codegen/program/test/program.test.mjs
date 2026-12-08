import assert from 'node:assert/strict';
import { test } from 'node:test';
import { generateProgram, Sections, BOARD_REGISTRY_VERSION } from '../index.mjs';
import { builder, counterIR } from '../fixtures/ir.mjs';
const output = r => { assert.equal(r.ok, true, JSON.stringify(r.diagnostics)); return r.files.find(f => f.path === 'sketch.ino').content; };
const code = r => r.diagnostics.find(d => d.severity === 'error')?.code;
function freeze(value) { if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
} return value; }
const adc = { opcode: 'fixture.adc', kind: 'value', type: 'number', inputs: {}, fields: {}, emit(context) { context.addCode(['analogRead(36)', 1]); } };
test('complete program has typed Unicode initializers, volatile globals and stable scope/ID names', async () => {
    const b = builder();
    b.scope('targetA', 'global', 'A');
    b.scope('targetB', 'global', 'B');
    b.symbol('a', 'number', { kind: 'number', value: 2.5 }, 'targetA', '同名');
    b.symbol('b', 'number', { kind: 'number', value: -0 }, 'targetB', '同名');
    b.symbol('s', 'string', { kind: 'string', value: '中文"\\\n\0' }, 'global', '文本');
    b.symbol('flag', 'boolean', { kind: 'boolean', value: true });
    b.symbol('items', 'list-string', { kind: 'list', items: [{ kind: 'string', value: '甲' }, { kind: 'string', value: '007' }] });
    const ir = freeze(b.ir), before = JSON.stringify(ir), result = await generateProgram(ir), source = output(result);
    assert.match(source, /volatile float .* = 2\.5;/);
    assert.match(source, /volatile float .* = -0\.0;/);
    assert.match(source, /String .* = "中文\\"\\\\\\012\\000";/);
    assert.match(source, /bool .* = true;/);
    assert.match(source, /SimpleList<String>/);
    assert.match(source, /push_back\("甲"\)/);
    assert.notEqual(result.symbols.find(s => s.symbolKey === 'a').cppName, result.symbols.find(s => s.symbolKey === 'b').cppName);
    assert.equal(JSON.stringify(ir), before);
    assert.deepEqual(await generateProgram(ir), result);
    assert.ok(result.dependencies.some(d => d.id === 'SimpleList' && d.resolution === 'unresolved'));
});
test('setup and loop remain distinct with one next traversal, source spans and fixed snapshot', async () => {
    const result = await generateProgram(counterIR()), source = output(result), setup = source.slice(source.indexOf('void setup'), source.indexOf('void loop')), loop = source.slice(source.indexOf('void loop'));
    assert.match(setup, / = 1;/);
    assert.doesNotMatch(setup, /\+=/);
    assert.match(loop, /\+= 1;/);
    assert.match(loop, /delay\(100\);/);
    assert.equal((source.match(/void setup\(\)/g) || []).length, 1);
    assert.equal((source.match(/void loop\(\)/g) || []).length, 1);
    assert.ok(result.nodeSpans.every(s => s.startUtf16 >= 0 && s.endUtf16 <= source.length));
    assert.equal(result.source.documentId, 1);
});
test('void procedures preserve argument identity/order, locals, forward declarations and recursion', async () => {
    const b = builder();
    b.scope('procScope');
    b.symbol('arg', 'number', null, 'procScope', '参数');
    b.symbol('local', 'string', { kind: 'string', value: '局部' }, 'procScope', '名称');
    const arg = b.node('argument_reporter_number', { scopeId: 'procScope', symbolKey: 'arg' }), call = b.node('procedures_call', { scopeId: 'procScope', procedureKey: 'p', inputs: { ARG0: b.input(arg) } });
    b.ir.procedures.push({ key: 'p', scopeId: 'procScope', displayName: '递归过程', sourceProcCode: '递归过程 %n', arguments: [{ symbolKey: 'arg', type: { id: 'number' } }], returnType: null, bodyId: call });
    const definition = b.node('procedures_definition', { scopeId: 'procScope', procedureKey: 'p' });
    b.root(definition, 'procedure');
    const entry = b.node('procedures_call', { procedureKey: 'p', inputs: { ARG0: b.input(b.number(3)) } });
    b.root(entry, 'setup');
    const result = await generateProgram(b.ir), source = output(result), name = result.procedures[0].cppName, param = result.symbols.find(s => s.symbolKey === 'arg').cppName;
    assert.ok(source.indexOf(`void ${name}(float ${param});`) < source.indexOf('void setup'));
    assert.match(source, /String .* = "局部";/);
    assert.ok(source.includes(`${name}(${param});`));
    assert.ok(source.includes(`${name}(3);`));
    assert.equal(result.nodeSpans.some(s => s.nodeId === definition), true);
});
test('original parameter precedence and one ADC occurrence are kept at each consumption', async () => {
    const b = builder(), read = b.node('fixture.adc'), empty = b.text(''), compare = b.node('operator_gt_equals', { inputs: { OPERAND1: b.input(read), OPERAND2: b.input(empty) } }), wait = b.node('control_wait', { inputs: { DURATION: b.input(b.number(1)) } }), condition = b.node('control_if', { inputs: { CONDITION: b.input(compare), SUBSTACK: b.input(wait, 'statement') } });
    b.root(condition);
    const source = output(await generateProgram(b.ir, { emitters: [adc] }));
    assert.match(source, /if \(\(\(analogRead\(36\)\)>=0\)\)/);
    assert.equal((source.match(/analogRead\(36\)/g) || []).length, 1);
    const c = builder(), shared = c.node('fixture.adc'), add = c.node('operator_add', { inputs: { NUM1: c.input(shared), NUM2: c.input(shared) } });
    c.symbol('n', 'number', { kind: 'number', value: 0 });
    c.root(c.node('data_setvariableto', { symbolKey: 'n', inputs: { VALUE: c.input(add) } }));
    assert.equal((output(await generateProgram(c.ir, { emitters: [adc] })).match(/analogRead\(36\)/g) || []).length, 2);
});
test('fresh parameters prevent original ASCII method mutation from changing immutable IR', async () => {
    const b = builder(), text = b.text('A'), a = b.node('operator_stringToASCII', { inputs: { STRING: b.input(text) } }), c = b.node('operator_stringToASCII', { inputs: { STRING: b.input(text) } }), sum = b.node('operator_add', { inputs: { NUM1: b.input(a), NUM2: b.input(c) } });
    b.symbol('n', 'number', { kind: 'number', value: 0 });
    b.root(b.node('data_setvariableto', { symbolKey: 'n', inputs: { VALUE: b.input(sum) } }));
    const before = JSON.stringify(b.ir), source = output(await generateProgram(freeze(b.ir)));
    assert.equal((source.match(/toascii\('A'\)/g) || []).length, 2);
    assert.equal(JSON.stringify(b.ir), before);
});
test('known boards respect normalized original yield and random dependency branches', async () => {
    for (const [board, yieldExpected] of [['arduino', false], ['esp32', true], ['fireBeetleEsp32E', false]]) {
        const b = builder(board), loop = b.node('control_loop');
        b.root(loop);
        const source = output(await generateProgram(b.ir));
        assert.equal(source.includes('yield();'), yieldExpected);
    }
    const b = builder(), random = b.node('operator_random', { inputs: { FROM: b.input(b.number(1)), TO: b.input(b.number(6)) } });
    b.symbol('n', 'number', { kind: 'number', value: 0 });
    b.root(b.node('data_setvariableto', { symbolKey: 'n', inputs: { VALUE: b.input(random) } }));
    const result = await generateProgram(b.ir);
    assert.match(output(result), /dfrobotRandomSeed\(\);/);
    assert.ok(result.dependencies.some(d => d.id === 'dfrobotRandomSeed' && d.resolution === 'unresolved'));
    assert.equal(Object.hasOwn(result, 'compiled'), false);
});
test('source-authorized empty conditions/substacks are distinct from missing numeric values', async () => {
    const b = builder();
    b.root(b.node('control_if'));
    assert.match(output(await generateProgram(b.ir)), /if \(false\)/);
    const c = builder();
    c.root(c.node('control_wait'));
    assert.equal(code(await generateProgram(c.ir)), 'INPUT_REQUIRED');
});
test('section coverage can clear implicit initialization and trusted static emitters add Unicode files', async () => {
    const sections = new Sections();
    assert.equal(sections.addSetupMainTop('pin13', 'implicit();'), true);
    assert.equal(sections.addSetupMainTop('pin13', 'ignored();'), false);
    assert.equal(sections.addSetupMainTop('pin13', '', true), true);
    assert.equal(sections.addSetupMainTop('pin13', 'must-not-return();'), false);
    const b = builder(), n = b.node('fixture.files');
    b.root(n, 'setup');
    const emitter = { opcode: 'fixture.files', kind: 'statement', inputs: {}, fields: {}, emit(ctx) { ctx.addFile('资料/helper.h', 'header', '#pragma once\n'); ctx.addSetupMainTop('pin13', 'pinMode(13, INPUT);'); ctx.addSetupMainTop('pin13', 'pinMode(13, OUTPUT);', true); ctx.addCode('digitalWrite(13, HIGH);'); } };
    const result = await generateProgram(b.ir, { emitters: [emitter] }), source = output(result);
    assert.match(source, /pinMode\(13, OUTPUT\)/);
    assert.doesNotMatch(source, /INPUT/);
    assert.equal(result.files[1].path, '资料/helper.h');
    assert.match(result.files[1].sha256, /^[a-f0-9]{64}$/);
    assert.ok(result.nodeSpans.some(s => s.path === '资料/helper.h' && s.nodeId === n));
});
test('graph cycle, statement sharing, wrong type, unknown opcode and malicious type text fail before output', async (t) => {
    const mutations = [
        ['cycle', 'GRAPH_CYCLE', b => { const n = b.root(b.node('control_wait', { inputs: { DURATION: b.input(b.number(1)) } })); b.ir.nodes[n].nextId = n; }],
        ['ownership', 'STATEMENT_OWNERSHIP', b => { const n = b.node('control_wait', { inputs: { DURATION: b.input(b.number(1)) } }); b.root(n); b.ir.roots.push({ nodeId: b.node('control_if', { inputs: { SUBSTACK: b.input(n, 'statement') } }), phase: 'setup', order: 99 }); }],
        ['type', 'TYPE_MISMATCH', b => b.root(b.node('control_wait', { inputs: { DURATION: b.input(b.text('bad')) } }))],
        ['unknown', 'OPCODE_UNSUPPORTED', b => b.root(b.node('arduino_missing'))],
        ['cpp injection', 'INVALID_IR', b => { b.symbol('n', 'number', { kind: 'number', value: 0 }); b.ir.symbols[0].type.cpp = 'int; attack();'; }],
        ['float limit', 'NUMBER_RANGE_UNSUPPORTED', b => b.symbol('n', 'number', { kind: 'number', value: Infinity })],
        ['numeric list initial', 'LIST_INITIAL_TYPE_UNSUPPORTED', b => b.symbol('x', 'list-string', { kind: 'list', items: [{ kind: 'number', value: 7 }] })],
        ['wrong snapshot', 'INVALID_SNAPSHOT', b => b.ir.source.documentId = '1'],
        ['unknown board', 'BOARD_UNSUPPORTED', b => b.ir.board.sourceId = 'from-usb'],
    ];
    for (const [label, expected, mutate] of mutations)
        await t.test(label, async () => { const b = builder(); mutate(b); const result = await generateProgram(b.ir); assert.equal(result.ok, false); assert.deepEqual(result.files, []); assert.equal(code(result), expected, JSON.stringify(result.diagnostics)); });
});
test('scope/procedure signature checks prevent collisions and illegal argument binding', async () => {
    const b = builder();
    b.scope('A');
    b.scope('B');
    b.symbol('a', 'number', { kind: 'number', value: 0 }, 'A');
    b.root(b.node('data_setvariableto', { scopeId: 'B', symbolKey: 'a', inputs: { VALUE: b.input(b.number(1, 'B')) } }));
    assert.equal(code(await generateProgram(b.ir)), 'SYMBOL_UNKNOWN');
    const c = builder();
    c.scope('p');
    c.symbol('arg', 'number', null, 'p');
    c.ir.procedures.push({ key: 'p', scopeId: 'p', displayName: 'p', sourceProcCode: 'p %s', arguments: [{ symbolKey: 'arg', type: { id: 'number' } }], returnType: null, bodyId: null });
    assert.equal(code(await generateProgram(c.ir)), 'PROCEDURE_SIGNATURE');
});
test('input accessors are rejected without executing them', async () => {
    let read = 0;
    const ir = counterIR();
    Object.defineProperty(ir, 'injected', { enumerable: true, get() { read++; throw Error('must not run'); } });
    const result = await generateProgram(ir);
    assert.equal(result.ok, false);
    assert.equal(read, 0);
});
test('input, node, depth, traversal and output budgets reject without truncation', async (t) => {
    await t.test('input bytes', async () => assert.equal(code(await generateProgram(counterIR(), { limits: { inputBytes: 10 } })), 'INPUT_BUDGET'));
    await t.test('node count', async () => assert.equal(code(await generateProgram(counterIR(), { limits: { nodes: 1 } })), 'IR_LIMIT'));
    await t.test('deep DAG in leaf-first insertion order', async () => { const b = builder(); let n = b.number(1); for (let i = 0; i < 10; i++)
        n = b.node('operator_add', { inputs: { NUM1: b.input(n), NUM2: b.input(b.number(1)) } }); b.symbol('n', 'number', { kind: 'number', value: 0 }); b.root(b.node('data_setvariableto', { symbolKey: 'n', inputs: { VALUE: b.input(n) } })); assert.equal(code(await generateProgram(b.ir, { limits: { depth: 5 } })), 'GRAPH_DEPTH_BUDGET'); });
    await t.test('visits', async () => assert.equal(code(await generateProgram(counterIR(), { limits: { visits: 1 } })), 'TRAVERSAL_BUDGET'));
    await t.test('entry output', async () => assert.equal(code(await generateProgram(counterIR(), { limits: { entryBytes: 20 } })), 'ENTRY_OUTPUT_BUDGET'));
    await t.test('extra-file output', async () => { const b = builder(); b.root(b.node('fixture.large')); const emitter = { opcode: 'fixture.large', kind: 'statement', inputs: {}, fields: {}, emit(c) { c.addFile('extra.cpp', 'cpp', 'x'.repeat(1000)); c.addCode(';'); } }; assert.equal(code(await generateProgram(b.ir, { emitters: [emitter], limits: { outputBytes: 500 } })), 'TOTAL_OUTPUT_BUDGET'); });
});
