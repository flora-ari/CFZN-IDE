import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Control, Operator, Procedures, assertCoreContext, invokeCore, methodCatalog } from '../index.mjs';
const p = (code, parType = 'math_number', codeType = typeof code) => ({ code, parType, codeType, checkType: [] });

// Local method facade only: this does not traverse a project or compile a program.
function fixture(board = 'uno', series = 'arduinoSeries') {
  const output = [], includes = new Map(), setup = new Map(), variables = [], functions = new Map();
  const context = {
    board, currentHeader: 'void loop()', ORDER_ATOMIC: 0, ORDER_UNARY_POSTFIX: 1, ORDER_UNARY_PREFIX: 2,
    ORDER_MULTIPLICATIVE: 3, ORDER_ADDITIVE: 4, ORDER_RELATIONAL: 6, ORDER_EQUALITY: 7, ORDER_LOGICAL_AND: 11, ORDER_LOGICAL_OR: 12,
    addCode(value) { output.push(value); }, addInclude(id, code) { includes.set(id, code); }, addSetupMainTop(id, code) { setup.set(id, code); },
    addVariable(id, name, kind) { variables.push({ id, name, kind }); return 'symbol_' + name; },
    transTextForVar(value) { return value; }, getBoardSeries() { return series; }, formatCodeInBraces(value) { return value; },
    getUserCustomFunction(id) { return functions.get(id); },
    addUserCustomFunction(funcInfo, header, replace) { functions.set(funcInfo.id, { funcInfo, header, replace }); },
  };
  return { context, output, includes, setup, variables, functions, run(family, name, parameters = {}, block = {}) { return invokeCore(family, name, context, block, parameters); } };
}

test('local arithmetic preserves original priorities including multiply/divide quirks', () => {
  const f = fixture();
  for (const [method, symbol] of [['operator_add', '+'], ['operator_subtract', '-'], ['operator_multiply', '*'], ['operator_divide', '/']]) {
    f.run('operator', method, { NUM1: p('a'), NUM2: p('b') }); assert.deepEqual(f.output.at(-1), [`a ${symbol} b`, 4]);
  }
  f.run('operator', 'operator_mod', { NUM1: p(9), NUM2: p(4) }); assert.deepEqual(f.output.at(-1), ['(int32_t(9)) % (int32_t(4))', 3]);
});

test('empty/numeric/non-numeric text comparison and one sensor expression are retained', () => {
  assert.deepEqual(Operator.getOpParameters('""', '"12"', 'text', 'text'), [0, 12]);
  assert.deepEqual(Operator.getOpParameters('"汉字"', '"-1.5"', 'text', 'text'), ['"汉字"', -1.5]);
  assert.deepEqual(Operator.getOpParameters2('"汉字"', '""', 'text', 'text'), ['String("汉字")', 0]);
  const f = fixture(); f.run('operator', 'operator_gt_equals', { OPERAND1: p('analogRead(36)', 'GetSensorList'), OPERAND2: p('""', 'text') });
  assert.deepEqual(f.output[0], ['analogRead(36)>=0', 6]); assert.equal(f.output[0][0].split('analogRead(36)').length - 1, 1);
  f.run('operator', 'operator_lt_equals', { OPERAND1: p('"abc"', 'text'), OPERAND2: p('"9"', 'text') });
  assert.deepEqual(f.output.at(-1), ['"abc"<=9', 6]);
});

test('original logical/math and parameter mutation semantics remain visible', () => {
  const f = fixture(); f.run('operator', 'operator_and', { OPERAND1: p('a'), OPERAND2: p('b') }); assert.deepEqual(f.output.at(-1), ['a && b', 11]);
  f.run('operator', 'operator_mathop', { OPERATOR: p('sqrt', 'menu'), NUM: p('read()') }); assert.deepEqual(f.output.at(-1), ['sqrt(read())', 1]);
  const parameters = { STRING: p('"A"', 'text', 'string') };
  f.run('operator', 'operator_stringToASCII', parameters); assert.equal(parameters.STRING.code, 'A'); assert.deepEqual(f.output.at(-1), ["toascii('A')", 1]);
});

test('random setup respects the original board exclusions', () => {
  for (const board of ['uno', 'esp32', 'esp8266', 'pico', 'esp32s3bit']) {
    const f = fixture(board); f.run('operator', 'operator_random', { FROM: p(1), TO: p(6) });
    assert.deepEqual(f.output[0], ['random(1, 6+1)', 1]); assert.equal(f.setup.has('dfrobotRandomSeed'), ['uno', 'esp32'].includes(board));
  }
});

test('control delays, substack output and board-family yield use the original branch', () => {
  const f = fixture(); f.run('control', 'control_wait', { DURATION: p('0.5') }); assert.equal(f.output[0], 'delay(500);');
  f.run('control', 'control_wait', { DURATION: p('seconds') }); assert.equal(f.output[1], 'delay(seconds * 1000);');
  for (const series of ['microbitSeries', 'mega2560Series', 'mpythonSeries', 'arduinoSeries', 'esp32Series']) {
    const g = fixture('test-board', series); g.run('control', 'control_repeat', { TIMES: p(2), SUBSTACK: p('tick();', 'statement') });
    assert.equal(g.output[0].includes('yield();'), ['microbitSeries', 'mega2560Series', 'mpythonSeries'].includes(series));
    assert.equal(g.output[0].split('tick();').length - 1, 1); assert.match(g.output[0], /index < 2/);
    assert.equal(Control.getYieldCode(g.context), g.output[0].includes('yield();') ? 'yield();' : '');
  }
});

test('control empty branches and repeat-until negation are not synthesized differently', () => {
  const f = fixture(); f.run('control', 'control_if', { CONDITION: p(false), SUBSTACK: p('') }); assert.match(f.output[0], /^if \(false\)/);
  f.run('control', 'control_repeat_until', { CONDITION: p('ready()'), SUBSTACK: p('work();') }); assert.match(f.output.at(-1), /while \(!ready\(\)\)/);
});

test('string helpers register DFString exactly and preserve arguments', () => {
  const f = fixture(); f.run('operator', 'operator_textsrobotsevenNew', { STRING1: p('"banana"', 'text'), STRING2: p('"na"', 'text'), LIST1: p('first', 'menu') });
  assert.deepEqual([...f.includes], [['DFString', '#include <DFString.h>']]);
  assert.deepEqual(f.output[0], ['dfstring.indexOf(String("banana"), String("na"))', 1]);
});

test('typed variable and list helpers register names/kinds/includes', () => {
  const f = fixture(), block = { getField(name) { return { text_: name === 'LIST' ? 'items' : 'score' }; } };
  f.run('data', 'data_variable', {}, block); assert.deepEqual(f.variables[0], { id: 'score', name: 'score', kind: 'number' }); assert.deepEqual(f.output[0], ['symbol_score', 0]);
  f.run('data', 'data_setStringto', { VALUE: p('"hello"', 'text') }, block); assert.equal(f.variables.at(-1).kind, 'string'); assert.equal(f.output.at(-1), 'symbol_score = "hello";');
  f.run('data', 'data_addtolist', { ITEM: p(7) }, block); assert.equal(f.variables.at(-1).kind, 'list'); assert.equal(f.includes.get('SimpleList'), '#include <SimpleList.h>'); assert.equal(f.output.at(-1), 'symbol_items.push_back(7);');
});

test('procedure helpers retain argument types, prefixes, function identity and call order', () => {
  assert.deepEqual(Procedures.getFuncArgsTypeArray('mix %s %n %b'), ['String', 'float', 'bool']);
  assert.deepEqual(['String', 'float', 'bool'].map(Procedures.getVariablePrefix), ['mind_s_', 'mind_n_', 'mind_b_']);
  assert.equal(Procedures.typeJudgment(['bool', 'int32_t']), 'float');
  const f = fixture(), custom = { procCode_: 'mix %s %n %b', displayNames_: ['label', 'amount', 'enabled'] };
  f.run('procedures', 'procedures_definition', {}, { getInputTargetBlock() { return custom; } });
  const definition = f.functions.get('DF_mixStringfloatbool');
  assert.ok(definition); assert.deepEqual(definition.funcInfo.argArrys, ['mind_s_label', 'mind_n_amount', 'mind_b_enabled']); assert.equal(definition.header, 'void loop()');
  f.run('procedures', 'procedures_call', { first: p('"x"'), second: p(2), third: p(true) }, { procCode_: custom.procCode_ });
  assert.equal(f.output.at(-1), 'DF_mix("x", 2, true);'); assert.deepEqual(f.functions.get('DF_mixStringfloatbool').funcInfo.argTypeArrys, ['String', 'float', 'bool']);
});

test('context validation includes transitive static helpers and rejects before producing output', () => {
  const f = fixture(); delete f.context.getBoardSeries;
  assert.throws(() => f.run('control', 'control_repeat', { TIMES: p(2), SUBSTACK: p('') }), error => error.code === 'MINDPLUS_CORE_CONTEXT_MISSING' && error.missing.includes('getBoardSeries()'));
  assert.equal(f.output.length, 0);
  assert.throws(() => assertCoreContext('operator', 'operator_add', { addCode() {} }), /ORDER_ADDITIVE/);
  assert.throws(() => invokeCore('operator', 'constructor', {}, {}, {}), error => error.code === 'MINDPLUS_CORE_METHOD_UNKNOWN');
  assert.throws(() => invokeCore('__proto__', 'operator_add', {}, {}, {}), error => error.code === 'MINDPLUS_CORE_METHOD_UNKNOWN');
  assert.ok(Object.isFrozen(methodCatalog.control.instance.control_repeat.methods));
});
