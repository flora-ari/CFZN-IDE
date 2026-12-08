import { methodCatalog } from '../core/index.mjs';
import { sourceAbi } from './source-abi.mjs';
const statements = new Set(['control_wait', 'control_repeat', 'control_if', 'control_if_else', 'control_if_else_special', 'control_wait_until', 'control_repeat_until', 'control_loop',
    'data_setvariableto', 'data_changevariableby', 'data_setStringto', 'data_addtolist', 'data_deleteoflist', 'data_deletealloflist', 'data_insertatlist', 'data_replaceitemoflist', 'procedures_definition', 'procedures_call']);
const params = {
    control_wait: 'DURATION', control_repeat: 'TIMES SUBSTACK', control_if: 'CONDITION SUBSTACK', control_if_else: 'CONDITION SUBSTACK SUBSTACK2', control_if_else_special: '', control_wait_until: 'CONDITION', control_repeat_until: 'CONDITION SUBSTACK', control_loop: 'SUBSTACK',
    operator_add: 'NUM1 NUM2', operator_subtract: 'NUM1 NUM2', operator_multiply: 'NUM1 NUM2', operator_divide: 'NUM1 NUM2', operator_random: 'FROM TO', operator_lt: 'OPERAND1 OPERAND2', operator_equals: 'OPERAND1 OPERAND2', operator_lt_equals: 'OPERAND1 OPERAND2', operator_gt: 'OPERAND1 OPERAND2', operator_gt_equals: 'OPERAND1 OPERAND2', operator_and: 'OPERAND1 OPERAND2', operator_or: 'OPERAND1 OPERAND2', operator_not: 'OPERAND', operator_join: 'STRING1 STRING2', operator_letter_of: 'STRING LETTER', operator_length: 'STRING', operator_contains: 'STRING1 STRING2', operator_textsrobotseven: 'STRING1 STRING2 STRING3 LIST1 LIST2', operator_textsrobotsevenNew: 'STRING1 STRING2 LIST1', operator_mod: 'NUM1 NUM2', operator_round: 'NUM', operator_mathop: 'OPERATOR NUM', operator_stringToNum: 'TYPE STRING', operator_numToASCII: 'NUM', operator_stringToASCII: 'STRING', operator_numToString: 'NUM', operator_map: 'FROMHIGH FROMLOW TOHIGH TOLOW VALUE', operator_constrain: 'MAX MIN VALUE',
    data_variable: '', data_setvariableto: 'VALUE', data_changevariableby: 'VALUE', data_string: '', data_setStringto: 'VALUE', data_stringStartWith: 'VALUE', data_listcontents: '', data_addtolist: 'ITEM', data_deleteoflist: 'INDEX', data_deletealloflist: '', data_insertatlist: 'INDEX ITEM', data_replaceitemoflist: 'INDEX ITEM', data_itemoflist: 'INDEX', data_itemnumoflist: 'ITEM', data_lengthoflist: '', data_listcontainsitem: 'ITEM', procedures_definition: '', procedures_call: '',
};
const menus = { OPERATOR: ['abs', 'floor', 'ceiling', 'sqrt', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'ln', 'log', 'e ^', '10 ^'], TYPE: ['Integer', 'Decimal'], LIST1: ['first', 'last'], LIST2: ['first', 'last'] };
const booleanResults = new Set(['operator_lt', 'operator_equals', 'operator_lt_equals', 'operator_gt', 'operator_gt_equals', 'operator_and', 'operator_or', 'operator_not', 'operator_contains', 'data_stringStartWith', 'data_listcontainsitem']);
const stringResults = new Set(['operator_join', 'operator_letter_of', 'operator_textsrobotseven', 'operator_numToASCII', 'operator_numToString', 'data_string', 'data_itemoflist']);
const anyScalar = ['number', 'string', 'boolean'];
export const TYPES = Object.freeze({ number: 'float', string: 'String', boolean: 'bool', 'list-string': 'SimpleList<String>' });
export const BOARDS = Object.freeze({
    arduino: Object.freeze({ board: 'arduino', series: 'unoSeries', profileId: 'uno-avr' }),
    esp32: Object.freeze({ board: 'esp32', series: 'mpythonSeries', profileId: 'esp32-4mb-dio' }),
    fireBeetleEsp32E: Object.freeze({ board: 'firebeetleesp32e', series: null, profileId: 'firebeetle-esp32e-4mb' }),
});
export const BOARD_REGISTRY_VERSION = 'mindplus-app585-c3-v1';
export const NAMING_RULE = 'ccraft-symbol-id-naming-v1';
export const LIMITS = Object.freeze({ inputBytes: 5 * 1024 ** 2, nodes: 20000, symbols: 10000, scopes: 1000, procedures: 1000, depth: 256, visits: 100000, entryBytes: 1024 ** 2, outputBytes: 8 * 1024 ** 2 });
const entries = [];
for (const [family, catalog] of Object.entries(methodCatalog))
    for (const name of Object.keys(catalog.instance)) {
        if (!Object.hasOwn(params, name))
            throw new Error('Core ABI not registered: ' + name);
        const inputs = {}, fields = {};
        for (const key of params[name].split(' ').filter(Boolean)) {
            if (Object.hasOwn(menus, key)) {
                fields[key] = { values: menus[key] };
                continue;
            }
            const statement = key.startsWith('SUBSTACK');
            let types = ['number'];
            if (['OPERAND1', 'OPERAND2'].includes(key))
                types = ['operator_and', 'operator_or'].includes(name) ? ['boolean'] : anyScalar;
            if (key === 'OPERAND' || key === 'CONDITION')
                types = ['boolean', 'number'];
            if (key.startsWith('STRING'))
                types = anyScalar;
            if (key === 'VALUE' && name === 'data_setStringto' || key === 'VALUE' && name === 'data_stringStartWith')
                types = ['string'];
            if (key === 'ITEM')
                types = anyScalar;
            if (name === 'operator_textsrobotseven')
                types = key === 'STRING1' ? ['string'] : ['number'];
            inputs[key] = { kind: statement ? 'statement' : 'value', types: statement ? [] : types, default: statement ? 'empty' : key === 'CONDITION' || key === 'OPERAND' || ['operator_and', 'operator_or'].includes(name) ? 'false' : null };
        }
        let symbolKind = null, symbolField = null;
        if (name.startsWith('data_')) {
            symbolKind = name.toLowerCase().includes('list') ? 'list-string' : ['data_string', 'data_setStringto', 'data_stringStartWith'].includes(name) ? 'string' : 'scalar';
            symbolField = symbolKind === 'list-string' ? 'LIST' : symbolKind === 'string' ? 'STRING' : 'VARIABLE';
        }
        const type = name === 'data_variable' ? 'symbol' : name === 'data_listcontents' ? 'list-string' : booleanResults.has(name) ? 'boolean' : stringResults.has(name) ? 'string' : 'number';
        const original = sourceAbi[name];
        let orderedInputs = inputs;
        if (original) {
            const inputArgs = original.args.filter(a => a.kind.startsWith('input_') && a.name !== 'custom_block');
            if (inputArgs.length !== Object.keys(inputs).length || inputArgs.some(a => !Object.hasOwn(inputs, a.name)))
                throw new Error('Source input ABI differs: ' + name);
            orderedInputs = Object.fromEntries(inputArgs.map(arg => { const abi = { ...inputs[arg.name] }; if (arg.cppTypes.length) {
                const mapping = { UINT32_T: 'number', INT32_T: 'number', FLOAT: 'number', BOOL: 'boolean', STRING: 'string', LIST: 'list-string' };
                if (arg.cppTypes.some(t => !mapping[t]))
                    throw new Error('Unknown source C++ type');
                abi.types = [...new Set(arg.cppTypes.map(t => mapping[t]))];
            } return [arg.name, abi]; }));
            for (const [field, abi] of Object.entries(fields)) {
                const originalField = original.args.find(a => a.name === field);
                if (!originalField?.values)
                    throw new Error('Missing source field ABI ' + name + '.' + field);
                abi.values = [...originalField.values];
            }
        }
        entries.push([name, { family, method: name, kind: statements.has(name) ? 'statement' : 'value', type, inputs: orderedInputs, fields, symbolKind, symbolField }]);
    }
export const CORE_RULES = Object.freeze(Object.fromEntries(entries));
export const LITERAL_RULES = Object.freeze({
    math_number: { kind: 'value', type: 'number', literal: 'number' }, math_whole_number: { kind: 'value', type: 'number', literal: 'number' }, math_positive_number: { kind: 'value', type: 'number', literal: 'number' },
    text: { kind: 'value', type: 'string', literal: 'string' }, literal_boolean: { kind: 'value', type: 'boolean', literal: 'boolean' },
    argument_reporter_number: { kind: 'value', type: 'number', argument: true }, argument_reporter_string_number: { kind: 'value', type: 'string', argument: true }, argument_reporter_boolean: { kind: 'value', type: 'boolean', argument: true },
});
