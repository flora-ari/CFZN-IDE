import type { EditorMetadata } from './editor-archive.ts';
import pinnedDevices from '../../../.runtime/web-openblock/openblock-vendor/device-descriptions.json' with { type: 'json' };
import { derivedInfo } from './extensions/board-info.ts';
import { strFromU8 } from 'fflate';
import auditedCfzn from '../vendor/mindplus/cfzn-insensor-0.0.1.json' with { type: 'json' };
import { normalizeNativeStageBlock, normalizeNativeStageMonitor } from './compat/native-stage-catalog.ts';
import cppCoreUi from '../vendor/mindplus/cpp-core-ui.json' with {type:'json'};

type Json = Record<string, any>;
// Names from the pinned OpenBlock block definitions. No foreign extension code is evaluated.
const scratchBlocks = new Set(`
control_forever control_repeat control_if control_if_else control_stop control_wait control_wait_until control_repeat_until control_while control_for_each control_start_as_clone control_create_clone_of_menu control_create_clone_of control_delete_this_clone control_get_counter control_incr_counter control_clear_counter control_all_at_once
data_variable data_setvariableto data_changevariableby data_showvariable data_hidevariable data_listcontents data_listindexall data_listindexrandom data_addtolist data_deleteoflist data_deletealloflist data_insertatlist data_replaceitemoflist data_itemoflist data_itemnumoflist data_lengthoflist data_listcontainsitem data_showlist data_hidelist
event_whenflagclicked event_whenthisspriteclicked event_whenstageclicked event_whenbroadcastreceived event_whenbackdropswitchesto event_whengreaterthan event_broadcast_menu event_broadcast event_broadcastandwait event_whenkeypressed event_whenarduinobegin
looks_sayforsecs looks_say looks_thinkforsecs looks_think looks_show looks_hide looks_changeeffectby looks_seteffectto looks_cleargraphiceffects looks_changesizeby looks_setsizeto looks_size looks_switchcostumeto looks_nextcostume looks_switchbackdropto looks_gotofrontback looks_goforwardbackwardlayers looks_backdropnumbername looks_costumenumbername looks_switchbackdroptoandwait looks_nextbackdrop looks_costume looks_backdrops
motion_movesteps motion_turnright motion_turnleft motion_pointindirection motion_pointtowards_menu motion_pointtowards motion_goto_menu motion_gotoxy motion_goto motion_glidesecstoxy motion_glideto_menu motion_glideto motion_changexby motion_setx motion_changeyby motion_sety motion_ifonedgebounce motion_setrotationstyle motion_xposition motion_yposition motion_direction
operator_add operator_subtract operator_multiply operator_divide operator_random operator_lt operator_equals operator_gt operator_and operator_or operator_not operator_join operator_letter_of operator_length operator_contains operator_mod operator_round operator_mathop
procedures_definition procedures_call procedures_prototype argument_reporter_boolean argument_reporter_string_number argument_reporter_number argument_reporter_string
sensing_touchingobject sensing_touchingobjectmenu sensing_touchingcolor sensing_coloristouchingcolor sensing_distanceto sensing_distancetomenu sensing_askandwait sensing_answer sensing_keypressed sensing_keyoptions sensing_mousedown sensing_mousex sensing_mousey sensing_setdragmode sensing_loudness sensing_timer sensing_resettimer sensing_of_object_menu sensing_of sensing_current sensing_dayssince2000 sensing_username
sound_sounds_menu sound_play sound_playuntildone sound_stopallsounds sound_seteffectto sound_changeeffectby sound_cleareffects sound_changevolumeby sound_setvolumeto sound_volume
math_number math_positive_number math_whole_number math_integer math_angle math_int8_number math_uint8_number math_int9_number math_uint10_number math_int11_number math_uint16_number math_int0to100_number math_0to100_number math_intn100to100_number math_n100to100_number math_half_angle text colour_picker note
`.trim().split(/\s+/));
const stageExtensions = new Set(['pen', 'music', 'text2speech', 'translate', 'videoSensing', 'makeymakey']);
const record = (value: unknown): value is Json => !!value && typeof value === 'object' && !Array.isArray(value);
interface Board { target: string; prefix: string; methodPrefix: string; start: string; esp: boolean; fire: boolean; methods?: string[] }
const boards: Record<string, Board> = {
  arduino: { target: 'arduinoUno', prefix: 'arduino.', methodPrefix: 'arduino_', start: 'arduino_functions', esp: false, fire: false },
  fireBeetleEsp32E: { target: 'firebeetleEsp32E', prefix: 'fireBeetleEsp32E.', methodPrefix: 'firebeetle_', start: 'fireBeetleEsp32E_functions', esp: true, fire: true, methods: ['start', 'set_serial', 'serial_send'] },
  'dev-DFRobot-arduinoUno@0.0.3': { target: 'arduinoUno', prefix: 'dev-DFRobot-arduinoUno@0.0.3_', methodPrefix: 'arduino_', start: 'start', esp: false, fire: false },
  'dev-DFRobot-Esp32@0.0.3': { target: 'arduinoEsp32', prefix: 'dev-DFRobot-Esp32@0.0.3_', methodPrefix: '', start: 'start', esp: true, fire: false },
  ...Object.fromEntries(['0.0.3', '0.0.7'].map(version => [`dev-DFRobot-firebeetleEsp32E@${version}`, {
    target: 'firebeetleEsp32E', prefix: `dev-DFRobot-firebeetleEsp32E@${version}_`, methodPrefix: 'firebeetle_', start: 'start', esp: true, fire: true,
  }])),
};
function choices(board: Board, category: string, opcode: string, parameter: string): Set<string> {
  const original = board.esp ? pinnedDevices.descriptions.arduinoEsp32 : pinnedDevices.descriptions.arduinoUno;
  const info: any[] = board.fire ? derivedInfo(original, board.target) : original;
  const group = info.find(item => item.id === category), block = group?.blocks.find((item: any) => item?.opcode === opcode);
  const menu = block?.arguments?.[parameter]?.menu;
  const items = group?.menus?.[menu]?.items;
  if (!Array.isArray(items)) throw new Error(`目标主板参数描述缺失：${board.target}/${opcode}/${parameter}。`);
  return new Set(items.map((item: any) => String(typeof item === 'object' ? item.value : item)));
}
const field = (block: Json, name: string) => Array.isArray(block.fields?.[name]) ? String(block.fields[name][0]) : undefined;
function conditionChains(target: Json) {
  const blocks = target.blocks;
  let sequence = 0;
  for (const [id, block] of Object.entries(blocks) as [string, Json][]) {
    if (block?.opcode !== 'control_if_else_special') continue;
    const mutation = block.mutation ?? {}, inputs = block.inputs ?? {};
    if (!record(mutation) || Object.keys(mutation).some(key => !['tagName', 'children', 'elseif', 'else'].includes(key)) ||
      mutation.children?.length || Object.keys(block.fields ?? {}).length || !/^(0|[1-9]\d*)$/.test(String(mutation.elseif ?? '0')) || !/^[01]$/.test(String(mutation.else ?? '0'))) throw new Error('Mind+ 条件积木 mutation 暂不支持。');
    const count = Number(mutation.elseif ?? 0), hasElse = Number(mutation.else ?? 0) === 1;
    if (count > 16 || Object.keys(inputs).some(key => key !== 'ELSE' && !/^(IF|DO)\d+$/.test(key) || /^(IF|DO)\d+$/.test(key) && Number(key.slice(2)) > count) || !hasElse && inputs.ELSE) throw new Error('Mind+ 条件积木分支结构暂不支持。');
    const reparent = (input: any, parent: string) => {
      if (!input) return;
      for (const child of input.slice(1)) if (typeof child === 'string') {
        if (!record(blocks[child])) throw new Error(`Mind+ 积木引用缺失：${child}。`);
        blocks[child].parent = parent;
      }
    };
    const branches = [id];
    for (let index = 1; index <= count; index++) {
      let next: string; do { next = `ccraft-import-branch-${sequence++}`; } while (Object.hasOwn(blocks, next));
      branches.push(next); blocks[next] = { opcode: '', next: null, parent: branches[index - 1], fields: {}, inputs: {}, shadow: false, topLevel: false };
    }
    for (let index = 0; index <= count; index++) {
      const branch = blocks[branches[index]!], next = branches[index + 1];
      branch.opcode = next || hasElse ? 'control_if_else' : 'control_if';
      branch.inputs = { ...(inputs[`IF${index}`] ? { CONDITION: inputs[`IF${index}`] } : {}), ...(inputs[`DO${index}`] ? { SUBSTACK: inputs[`DO${index}`] } : {}),
        ...(next ? { SUBSTACK2: [2, next] } : hasElse && inputs.ELSE ? { SUBSTACK2: inputs.ELSE } : {}) };
      for (const input of Object.values(branch.inputs)) reparent(input, branches[index]!);
      delete branch.mutation;
    }
  }
}
function scalarTables(target: Json, mode: string, usedVariables: Set<string>, cppCore = false) {
  target.variables ??= {};
  for (const kind of ['strings', 'mcvariables']) {
    if (target[kind] === undefined) continue;
    if (!record(target[kind])) throw new Error(`Mind+ ${kind} 变量表无效。`);
    const usedStrings = kind === 'strings' ? Object.keys(target[kind]).filter(id => usedVariables.has(id)) : [];
    if (mode === 'upload' && usedStrings.length && !cppCore) throw new Error(`暂不支持 Mind+ 上传积木引用的字符串变量：${usedStrings.map(id => target[kind][id]?.[0] ?? id).join('、')}。目标生成器没有等价的字符串变量类型，当前项目保持不变。`);
    for (const [id, value] of Object.entries(target[kind])) {
      if (!Array.isArray(value) || value.length !== 2 && !(cppCore&&value.length===3&&typeof value[2]==='string') || typeof value[0] !== 'string' || !['string', 'number', 'boolean'].includes(typeof value[1])) throw new Error(`暂不支持 Mind+ 变量：${id}（${kind}）。`);
      if (Object.hasOwn(target.variables, id) && JSON.stringify(target.variables[id]) !== JSON.stringify(value)) throw new Error(`Mind+ 变量 ID 冲突：${id}。`);
      if (Object.hasOwn(target.lists ?? {}, id) || Object.hasOwn(target.broadcasts ?? {}, id)) throw new Error(`Mind+ 变量 ID 冲突：${id}。`);
      target.variables[id] = cppCore?value.slice(0,2):value;
    }
    delete target[kind];
  }
}

// The official Uno 0.0.3 generator, and the original 1.x blink project, establish
// these exact aliases. No generic prefix stripping or board-name guessing.
function hardwareBlocks(target: Json, board: Board, unsupported: Set<string>) {
  const blocks: Json = target.blocks;
  const generated = new Set<string>();
  let sequence = 0;
  const create = (opcode: string, parent: string | null, fields: Json = {}, inputs: Json = {}, shadow = false) => {
    let id: string; do { id = `ccraft-import-${sequence++}`; } while (Object.hasOwn(blocks, id));
    blocks[id] = { opcode, next: null, parent, inputs, fields, shadow, topLevel: false }; generated.add(id); return id;
  };
  const method = (block: Json) => {
    if (typeof block.opcode !== 'string' || !block.opcode.startsWith(board.prefix)) return '';
    const source = block.opcode.slice(board.prefix.length);
    const name = source === board.start ? 'start' : source.startsWith(board.methodPrefix) ? source.slice(board.methodPrefix.length) : '';
    return board.methods && !board.methods.includes(name) ? '' : name;
  };
  const originals = Object.entries(blocks).filter(([, block]) => record(block));
  const staticValue = (block: Json, name: string) => {
    if (Object.hasOwn(block.fields ?? {}, name) && Object.hasOwn(block.inputs ?? {}, name)) throw new Error(`Mind+ ${block.opcode} 的 ${name} 同时出现在 fields 和 inputs。`);
    if (Object.hasOwn(block.fields ?? {}, name)) return field(block, name);
    const literal = block.inputs?.[name]?.[1];
    return Array.isArray(literal) && [4, 5, 6, 7, 8].includes(literal[0]) ? String(literal[1]) : undefined;
  };
  const explicitPins = new Set(originals.filter(([, block]) => method(block) === 'set_pinMode').map(([, block]) => staticValue(block, 'PIN')));
  const explicitSerial = originals.some(([, block]) => method(block) === 'set_serial');
  const initialPins = new Map<string, string>();
  let implicitSerial = false;
  const ensurePin = (pin: string, mode: string) => {
    if (explicitPins.has(pin)) return;
    if (initialPins.has(pin) && initialPins.get(pin) !== mode) throw new Error(`暂不支持同一引脚 ${pin} 的冲突隐式初始化，请在 Mind+ 中明确设置引脚模式。`);
    initialPins.set(pin, mode);
  };
  for (const [id, block] of originals) {
    const originalOpcode = block.opcode, name = method(block); if (!name) continue;
    const fields = block.fields ?? {}, inputs = block.inputs ?? {};
    const takeField = (key: string, choices?: Set<string>) => {
      const value = staticValue({ ...block, fields, inputs }, key);
      if (value === undefined || choices && !choices.has(value)) throw new Error(`Mind+ ${block.opcode} 的 ${key} 参数不受支持：${value ?? (Object.hasOwn(inputs, key) ? '动态输入，目标需要静态菜单值' : '缺失')}。`);
      return value;
    };
    const valueInput = (key: string, numeric = false) => {
      if (Object.hasOwn(fields, key) && Object.hasOwn(inputs, key)) throw new Error(`Mind+ ${block.opcode} 的 ${key} 同时出现在 fields 和 inputs。`);
      if (inputs[key]) return inputs[key];
      const value = takeField(key);
      if (numeric && !Number.isFinite(Number(value))) throw new Error(`Mind+ ${block.opcode} 的 ${key} 不是数值。`);
      return [1, [numeric ? 4 : 10, value]];
    };
    const allowed = (keys: string[]) => {
      for (const key of [...Object.keys(fields), ...Object.keys(inputs)]) if (!keys.includes(key)) throw new Error(`暂不支持 Mind+ ${block.opcode} 的参数 ${key}。`);
    };
    const serialFields = board.esp ? { NO: ['0', null] } : {};
    if (name === 'start') {
      allowed([]); block.opcode = 'event_whenarduinobegin';
    } else if (name === 'set_pinMode') {
      allowed(['PIN', 'PINMODE']); block.opcode = 'arduino_pin_setPinMode'; block.fields = { PIN: [takeField('PIN', choices(board, 'pin', 'setPinMode', 'PIN')), null], MODE: [takeField('PINMODE', new Set(['INPUT', 'OUTPUT', 'INPUT_PULLUP'])), null] }; block.inputs = {};
    } else if (name === 'set_digital') {
      allowed(['PIN', 'LEVEL']); const pin = takeField('PIN', choices(board, 'pin', 'setDigitalOutput', 'PIN')), level = takeField('LEVEL', new Set(['HIGH', 'LOW']));
      ensurePin(pin, 'OUTPUT'); block.opcode = 'arduino_pin_setDigitalOutput'; block.fields = { PIN: [pin, null] };
      block.inputs = { LEVEL: [1, create('arduino_pin_menu_level', id, { level: [level, null] }, {}, true)] };
    } else if (name === 'set_pwm') {
      if (board.fire) throw new Error('暂不支持 Mind+ FireBeetle 的 10 位 PWM：目标积木为 8 位输出，不能等价转换。');
      const targetName = board.esp ? 'esp32SetPwmOutput' : 'setPwmOutput';
      allowed(['PIN', 'VALUE']); block.opcode = 'arduino_pin_' + targetName; block.fields = { PIN: [takeField('PIN', choices(board, 'pin', targetName, 'PIN')), null] }; block.inputs = { OUT: valueInput('VALUE', true) };
    } else if (name === 'read_dig' || name === 'read_analog') {
      allowed(['PIN', 'MODULE']);
      if (field(block, 'MODULE') === 'Line Sensor') throw new Error('暂不支持 Mind+ Line Sensor 的反相读取。');
      const targetName = name === 'read_dig' ? 'readDigitalPin' : 'readAnalogPin';
      const pin = takeField('PIN', choices(board, 'pin', targetName, 'PIN'));
      if (name === 'read_dig') ensurePin(pin, 'INPUT');
      block.opcode = 'arduino_pin_' + targetName; block.fields = { PIN: [pin, null] }; block.inputs = {};
    } else if (name === 'set_serial') {
      const targetName = board.esp ? 'multiSerialBegin' : 'serialBegin';
      allowed(['BAUD']); block.opcode = 'arduino_serial_' + targetName; block.fields = { ...serialFields, VALUE: [takeField('BAUD', choices(board, 'serial', targetName, 'VALUE')), null] }; block.inputs = {};
    } else if (name === 'serial_send') {
      allowed(['WAY', 'STRING', 'LINE']);
      if (takeField('WAY') !== 'string output') throw new Error(`暂不支持 Mind+ 串口发送方式：${field(block, 'WAY')}。`);
      const line = takeField('LINE', new Set(['Wrap', 'No-Wrap']));
      block.opcode = 'arduino_serial_' + (board.esp ? 'multiSerialPrint' : 'serialPrint'); block.fields = { ...serialFields, EOL: [line === 'Wrap' ? 'warp' : 'noWarp', null] }; block.inputs = { VALUE: valueInput('STRING') }; implicitSerial = true;
    } else if (name === 'readserialdata' && board.esp) {
      allowed([]); block.opcode = 'arduino_serial_multiSerialReadAByte'; block.fields = serialFields; block.inputs = {}; implicitSerial = true;
    } else unsupported.add(`积木 ${block.opcode}`);
    if (block.opcode !== originalOpcode) generated.add(id);
  }
  const initializers = [...initialPins].map(([pin, mode]) => ({ opcode: 'arduino_pin_setPinMode', fields: { PIN: [pin, null], MODE: [mode, null] } }));
  if (implicitSerial && !explicitSerial) initializers.push({ opcode: 'arduino_serial_' + (board.esp ? 'multiSerialBegin' : 'serialBegin'), fields: { ...(board.esp ? { NO: ['0', null] } : {}), VALUE: ['9600', null] } } as any);
  if (initializers.length) {
    const hats = originals.filter(([, block]) => block.opcode === 'event_whenarduinobegin');
    if (hats.length !== 1) throw new Error('Mind+ 隐式初始化需要一个明确的 Arduino 启动脚本；当前结构暂不支持。');
    let [previous, start] = hats[0]!, next = start.next;
    for (const init of initializers) { const id = create(init.opcode, previous, init.fields); blocks[previous].next = id; previous = id; }
    blocks[previous].next = next;
    if (next) blocks[next].parent = previous;
  }
  return generated;
}

// The observed refactor web export may be an upload document with no board.
function emptyWebUpload(source: Json, mode: string, newer: boolean) {
  if (!newer || mode !== 'upload' || source.meta?.refactorVersion !== true) return false;
  const device = source.device;
  if (device !== undefined && device !== null && !(typeof device === 'object' && !Array.isArray(device) && device.deviceId === null)) return false;
  for (const key of ['extensions', 'thirdExtensions', 'deviceExtensions']) {
    if (source[key] !== undefined && (!Array.isArray(source[key]) || source[key].length)) return false;
  }
  for (const code of [source.code, source.pageInfo?.writeCode]) if (code !== undefined && (typeof code !== 'string' || code.trim())) return false;
  return Array.isArray(source.targets) && source.targets.length > 0 && source.targets.every((target: any) =>
    target && typeof target === 'object' && target.blocks && typeof target.blocks === 'object' && !Array.isArray(target.blocks) && !Object.keys(target.blocks).length);
}

export function normalizeMindProject(source: Json, mode: 'realtime' | 'upload', newer: boolean, archive: Record<string, Uint8Array> = {}, cppCore = false): { project: Json; metadata: EditorMetadata } {
  const emptyUpload = emptyWebUpload(source, mode, newer);
  const project = structuredClone(source);
  if (!Array.isArray(project.targets) || !project.targets.length) throw new Error('Mind+ 项目缺少有效角色。');
  const unsupported = new Set<string>();
  const extensions: string[] = [];
  const dependencies = new Set<string>();
  let board: Board | undefined;
  let cfznAllowed = false;
  const usedVariables = new Set<string>();
  const primitiveReferences = (value: any) => {
    if (!Array.isArray(value)) return;
    if ([12, 13].includes(value[0]) && typeof value[2] === 'string') usedVariables.add(value[2]);
    else value.forEach(primitiveReferences);
  };
  for (const target of project.targets) for (const block of Object.values(target.blocks ?? {}) as any[]) {
    primitiveReferences(block);
    for (const value of Object.values(block?.fields ?? {}) as any[]) if (Array.isArray(value) && typeof value[1] === 'string') usedVariables.add(value[1]);
    for (const value of Object.values(block?.inputs ?? {})) primitiveReferences(value);
  }
  if (project.thirdExtensions !== undefined && !Array.isArray(project.thirdExtensions)) throw new Error('Mind+ thirdExtensions 必须是数组。');
  for (const id of project.thirdExtensions ?? []) {
    if (id !== 'cfzn-insensor-thirdex' || mode !== 'upload' || newer) { unsupported.add(`第三方扩展 ${String(id)}`); continue; }
    const configBytes = archive['cfzn-insensor-thirdex/config.json'], main = archive['cfzn-insensor-thirdex/arduinoC/main.ts'];
    let config: Json | undefined;
    try { config = configBytes && JSON.parse(strFromU8(configBytes)); } catch { /* Report the audited extension identity below. */ }
    if (!config || config.author !== auditedCfzn.author || config.id !== auditedCfzn.id || config.version !== auditedCfzn.version ||
      config.asset?.arduinoC?.version !== auditedCfzn.version || config.asset?.arduinoC?.main !== 'main.ts' || !main || strFromU8(main) !== auditedCfzn.mainSource) {
      throw new Error('CFZN 模拟传感器扩展不是已审阅的 0.0.1 定义，当前项目保持不变。');
    }
    cfznAllowed = true; dependencies.add('mindplusCompat');
  }
  if (project.extensions !== undefined && !Array.isArray(project.extensions)) throw new Error('Mind+ extensions 必须是数组。');
  for (const id of project.extensions ?? []) {
    if (stageExtensions.has(id)) extensions.push(id);
    else if (boards[id] && (newer ? id.startsWith('dev-') : !id.startsWith('dev-'))) {
      if (board && board !== boards[id]) throw new Error('Mind+ 项目包含多个主板，不能合并导入。');
      board = boards[id];
    }
    else unsupported.add(`${String(id).startsWith('dev-') ? '主板' : '扩展'} ${String(id)}`);
  }
  if (project.assets && Object.keys(project.assets).length) unsupported.add('硬件附加资源 assets');
  const typedCpp = cppCore && mode === 'upload' && !!board && ['arduinoUno','firebeetleEsp32E'].includes(board.target);
  const cppOpcodes = new Set(cppCoreUi.blocks.map(block=>block.opcode));
  for (const target of project.targets) {
    if (!record(target) || !record(target.blocks)) throw new Error('Mind+ 角色积木数据无效。');
    scalarTables(target, mode, usedVariables, typedCpp);
    if(typedCpp)for(const[id,value]of Object.entries(target.variables??{})as[string,any][])if(Array.isArray(value)&&typeof value[2]==='string')target.variables[id]=value.slice(0,2);
    conditionChains(target);
    const generated = board && mode === 'upload' ? hardwareBlocks(target, board, unsupported) : new Set<string>();
    for (const [id, block] of Object.entries(target.blocks)) {
      // Scratch's serialized variable/list reporters use compact primitive arrays.
      if (Array.isArray(block) && [12, 13].includes(block[0])) continue;
      if (!record(block) || typeof block.opcode !== 'string') throw new Error(`Mind+ 积木数据无效：${id}。`);
      const nativeStage = normalizeNativeStageBlock(block, target.blocks, mode);
      if (nativeStage) { generated.add(id); if (nativeStage.extension) extensions.push(nativeStage.extension); }
      if (block.opcode === 'cfzn-insensor-thirdex.GetSensorList' && cfznAllowed && board) {
        const sensor = field(block, 'Sensor'), pin = field(block, 'IO');
        if (Object.keys(block.inputs ?? {}).length || Object.keys(block.fields ?? {}).some(key => !['Sensor', 'IO'].includes(key)) ||
          !sensor || !['LightSensor', 'rainSensor', 'MQ2'].includes(sensor) || !pin || !['34', '36', '39'].includes(pin) || !choices(board, 'pin', 'readAnalogPin', 'PIN').has(pin)) {
          throw new Error(`CFZN 模拟传感器参数不受支持：Sensor=${sensor ?? '缺失'}，IO=${pin ?? '缺失'}。`);
        }
        block.opcode = 'mindplusCompat_GetSensorList'; block.fields = { Sensor: block.fields.Sensor.slice(0, 2), PIN: block.fields.IO.slice(0, 2) };
        generated.add(id);
      }
      if (['operator_gt_equals', 'operator_lt_equals'].includes(block.opcode) && mode === 'upload' && !newer) {
        if (Object.keys(block.fields ?? {}).length || Object.keys(block.inputs ?? {}).some(key => !['OPERAND1', 'OPERAND2'].includes(key)) || block.mutation) throw new Error('Mind+ 比较积木结构不受支持。');
        block.opcode = block.opcode === 'operator_gt_equals' ? 'mindplusCompat_greaterEqual' : 'mindplusCompat_lessEqual'; generated.add(id); dependencies.add('mindplusCompat');
      }
      if (mode === 'realtime' && ['data_string', 'data_setStringto'].includes(block.opcode)) {
        if (!Array.isArray(block.fields?.STRING) || Object.keys(block.fields).some(key => key !== 'STRING') || Object.keys(block.inputs ?? {}).some(key => key !== 'VALUE')) throw new Error(`Mind+ 字符串变量积木参数不支持：${id}。`);
        block.opcode = block.opcode === 'data_string' ? 'data_variable' : 'data_setvariableto';
        block.fields = { VARIABLE: block.fields.STRING.slice(0, 2) };
      }
      if (!newer && block.opcode === 'control_loop') block.opcode = 'control_forever';
      if (typedCpp && cppOpcodes.has(block.opcode)) {
        const abi=cppCoreUi.blocks.find(entry=>entry.opcode===block.opcode)!;
        const fields=Object.keys(abi.fields),inputs=Object.keys(abi.inputs);
        if(abi.symbolField)fields.push(abi.symbolField);
        if(block.mutation||Object.keys(block.fields??{}).some(key=>!fields.includes(key))||Object.keys(block.inputs??{}).some(key=>!inputs.includes(key)))throw new Error('C3 核心积木参数尚未审阅：'+block.opcode);
        for(const[name,rule]of Object.entries(abi.fields))if(!(rule as any).values?.includes(field(block,name)))throw new Error('C3 核心积木菜单无效：'+block.opcode+'/'+name);
        dependencies.add('mindplusCppCore');
      }
      if (!scratchBlocks.has(block.opcode) && !generated.has(id) && !(typedCpp && cppOpcodes.has(block.opcode))) unsupported.add(`积木 ${block.opcode}`);
      if (record(block.position)) {
        if (block.topLevel) { block.x ??= block.position.x; block.y ??= block.position.y; }
        delete block.position;
      }
    }
  }
  for (const monitor of project.monitors ?? []) {
    const nativeStage = normalizeNativeStageMonitor(monitor, mode);
    if (nativeStage) { if (nativeStage.extension) extensions.push(nativeStage.extension); continue; }
    if (mode === 'realtime' && monitor.opcode === 'data_string') { monitor.opcode = 'data_variable'; monitor.params = { VARIABLE: monitor.params?.STRING }; }
    if (!scratchBlocks.has(monitor.opcode)) unsupported.add(`监视器积木 ${String(monitor.opcode)}`);
  }
  if (unsupported.size) throw new Error('暂不支持导入此 Mind+ 项目：' + [...unsupported].join('；') + '。当前项目保持不变。');
  if (mode === 'upload' && !board && !emptyUpload) throw new Error('Mind+ 上传项目尚未识别到受支持的主板。当前项目保持不变。');
  if (mode === 'realtime' && board) throw new Error('暂不支持此 Mind+ 主板的实时硬件协议项目。');
  const manualSource = newer ? project.code : project.pageInfo?.writeCode;
  if (manualSource !== undefined && typeof manualSource !== 'string') throw new Error('Mind+ 手写代码格式无效。');
  if (manualSource?.trim() && mode !== 'upload') throw new Error('暂不支持实时模式中的 Mind+ 手写代码。当前项目保持不变。');
  project.programMode = mode;
  project.device = board ? { deviceId: board.target, type: 'arduino', pnpIdList: [] } : { deviceId: null, type: null, pnpIdList: [] };
  project.deviceExtensions = [...dependencies];
  project.extensions = [...new Set(extensions)];
  delete project.thirdExtensions;
  delete project.pageInfo;
  delete project.code;
  return { project, metadata: manualSource?.trim() ? { version: 1, codeMode: 'manual', manualSource } : { version: 1, codeMode: 'generated' } };
}
