// Exact reverse entries from Mind+ 1.8.1 module 346 (unit 101e34f7c26fb9dfb65d,
// source UTF16 7852802), checked against the pinned OpenBlock extension getInfo.
// This is data/validation only: project-provided code and arbitrary prefixes are never loaded.
type Json = Record<string, any>;
interface StageBlock {
  extension: string | null;
  source: string;
  opcode: string;
  inputs: readonly string[];
  reporter?: boolean;
  menu?: { field: string; values: readonly string[] };
  sourceField?: { field: string; menuOpcode: string; values: readonly string[]; color?: boolean };
}
const drums = Array.from({ length: 18 }, (_, index) => String(index + 1));
const instruments = Array.from({ length: 21 }, (_, index) => String(index + 1));
const colors = ['color', 'saturation', 'brightness', 'transparency'];
const voices = ['ALTO', 'TENOR', 'SQUEAK', 'GIANT', 'KITTEN'];
const spoken = ['ar', 'zh-cn', 'da', 'nl', 'en', 'fr', 'de', 'hi', 'is', 'it', 'ja', 'ko', 'nb', 'pl', 'pt-br', 'pt', 'ro', 'ru', 'es', 'sv', 'tr', 'cy'];
// Values from pinned scratch-translate-extension-languages menuMap, not locale labels.
// Its inert JSON (upstream GUI module 628) SHA256: 43f9137cb8566751e1f62a226e114c2dcc886dbd75e071cad840f5688a1f6beb.
const languages = ['am', 'ar', 'az', 'bg', 'ca', 'cs', 'cy', 'da', 'de', 'el', 'en', 'es', 'et', 'eu', 'fa', 'fi', 'fr', 'ga', 'gd', 'gl', 'he', 'hr', 'hu', 'id', 'is', 'it', 'ja', 'ko', 'lt', 'lv', 'mi', 'nb', 'nl', 'pl', 'pt', 'ro', 'ru', 'sk', 'sl', 'sr', 'sv', 'th', 'tr', 'uk', 'vi', 'zh-cn', 'zh-tw', 'zu'];
const attribute = ['motion', 'direction'], subject = ['Stage', 'this sprite'], video = ['off', 'on', 'on-flipped'];
const command = (extension: string, source: string, opcode: string, inputs: string[] = [], reporter = false): StageBlock => ({ extension, source, opcode, inputs, reporter });
const menu = (extension: string, source: string, opcode: string, field: string, values: string[]): StageBlock => ({ extension, source, opcode, inputs: [], menu: { field, values } });
export const nativeStageBlocks: readonly StageBlock[] = [
  command('music', 'music.playDrumForBeats', 'music_playDrumForBeats', ['DRUM', 'BEATS']),
  command('music', 'music.midiPlayDrumForBeats', 'music_midiPlayDrumForBeats', ['DRUM', 'BEATS']),
  command('music', 'music.restForBeats', 'music_restForBeats', ['BEATS']),
  command('music', 'music.playNoteForBeats', 'music_playNoteForBeats', ['NOTE', 'BEATS']),
  command('music', 'music.setInstrument', 'music_setInstrument', ['INSTRUMENT']),
  command('music', 'music.midiSetInstrument', 'music_midiSetInstrument', ['INSTRUMENT']),
  command('music', 'music.setTempo', 'music_setTempo', ['TEMPO']),
  command('music', 'music.changeTempo', 'music_changeTempo', ['TEMPO']),
  command('music', 'music.getTempo', 'music_getTempo', [], true),
  menu('music', 'music.menu.INSTRUMENT', 'music_menu_INSTRUMENT', 'INSTRUMENT', instruments),
  menu('music', 'music.menu.DRUM', 'music_menu_DRUM', 'DRUM', drums),
  command('pen', 'pen.clear', 'pen_clear'), command('pen', 'pen.stamp', 'pen_stamp'),
  command('pen', 'pen.penDown', 'pen_penDown'), command('pen', 'pen.penUp', 'pen_penUp'),
  { ...command('pen', 'pen.setPenColorToColor', 'pen_setPenColorToColor', ['COLOR']), sourceField: { field: 'COLOR', menuOpcode: 'colour_picker', values: [], color: true } },
  command('pen', 'pen.changePenColorParamBy', 'pen_changePenColorParamBy', ['COLOR_PARAM', 'VALUE']),
  command('pen', 'pen.setPenColorParamTo', 'pen_setPenColorParamTo', ['COLOR_PARAM', 'VALUE']),
  command('pen', 'pen.changePenSizeBy', 'pen_changePenSizeBy', ['SIZE']),
  command('pen', 'pen.setPenSizeTo', 'pen_setPenSizeTo', ['SIZE']),
  command('pen', 'pen.setPenShadeToNumber', 'pen_setPenShadeToNumber', ['SHADE']),
  command('pen', 'pen.changePenShadeBy', 'pen_changePenShadeBy', ['SHADE']),
  command('pen', 'pen.setPenHueToNumber', 'pen_setPenHueToNumber', ['HUE']),
  command('pen', 'pen.changePenHueBy', 'pen_changePenHueBy', ['HUE']),
  menu('pen', 'pen.menu.colorParam', 'pen_menu_colorParam', 'colorParam', colors),
  command('videoSensing', 'videoSensing.whenMotionGreaterThan', 'videoSensing_whenMotionGreaterThan', ['REFERENCE']),
  command('videoSensing', 'videoSensing.videoOn', 'videoSensing_videoOn', ['ATTRIBUTE', 'SUBJECT'], true),
  command('videoSensing', 'videoSensing.videoToggle', 'videoSensing_videoToggle', ['VIDEO_STATE']),
  command('videoSensing', 'videoSensing.setVideoTransparency', 'videoSensing_setVideoTransparency', ['TRANSPARENCY']),
  menu('videoSensing', 'videoSensing.menu.ATTRIBUTE', 'videoSensing_menu_ATTRIBUTE', 'ATTRIBUTE', attribute),
  menu('videoSensing', 'videoSensing.menu.SUBJECT', 'videoSensing_menu_SUBJECT', 'SUBJECT', subject),
  menu('videoSensing', 'videoSensing.menu.VIDEO_STATE', 'videoSensing_menu_VIDEO_STATE', 'VIDEO_STATE', video),
  command('translate', 'translate.getTranslate', 'translate_getTranslate', ['WORDS', 'LANGUAGE'], true),
  command('translate', 'translate.getViewerLanguage', 'translate_getViewerLanguage', [], true),
  menu('translate', 'translate.menu.languages', 'translate_menu_languages', 'languages', languages),
  command('text2speech', 'text2speech.speakAndWait', 'text2speech_speakAndWait', ['WORDS']),
  { ...command('text2speech', 'text2speech.setVoice', 'text2speech_setVoice', ['VOICE']), sourceField: { field: 'VOICE', menuOpcode: 'text2speech_menu_voices', values: voices } },
  { ...command('text2speech', 'text2speech.setLanguage', 'text2speech_setLanguage', ['LANGUAGE']), sourceField: { field: 'LANGUAGE', menuOpcode: 'text2speech_menu_languages', values: spoken } },
  menu('text2speech', 'text2speech.menu.voices', 'text2speech_menu_voices', 'voices', voices),
  menu('text2speech', 'text2speech.menu.languages', 'text2speech_menu_languages', 'languages', spoken),
];
const touching: StageBlock[] = [
  { extension: null, source: 'event_whentouchingobject', opcode: 'event_whentouchingobject', inputs: ['TOUCHINGOBJECTMENU'] },
  { extension: null, source: 'event_touchingobjectmenu', opcode: 'event_touchingobjectmenu', inputs: [], menu: { field: 'TOUCHINGOBJECTMENU', values: ['_mouse_', '_edge_'] } },
];
const byOpcode = new Map([...nativeStageBlocks, ...touching].flatMap(spec => [[spec.source, spec], [spec.opcode, spec]] as [string, StageBlock][]));
const object = (value: any): value is Json => !!value && typeof value === 'object' && !Array.isArray(value);
const fail = (opcode: string, reason: string): never => { throw new Error(`Mind+ 舞台积木 ${opcode}：${reason}。当前项目保持不变。`); };
function emptyMutation(block: Json) {
  const value = block.mutation;
  return value === undefined || object(value) && Object.keys(value).every(key => key === 'tagName' || key === 'children') &&
    (value.tagName === undefined || value.tagName === 'mutation') && (value.children === undefined || Array.isArray(value.children) && value.children.length === 0);
}
function menuValue(value: any, spec: StageBlock) {
  if (!Array.isArray(value) || value.length < 1 || value.length > 3 || !['string', 'number'].includes(typeof value[0])) return false;
  const text = String(value[0]);
  return spec.menu!.values.includes(text);
}

/** Returns null for non-C0 blocks, otherwise validates and normalizes only exact ABI entries. */
export function normalizeNativeStageBlock(block: Json, blocks: Json, mode: string): { extension: string | null } | null {
  const spec = byOpcode.get(block.opcode);
  if (!spec) return null;
  if (mode !== 'realtime') fail(block.opcode, '需要实时舞台模式');
  if (!emptyMutation(block)) fail(block.opcode, '不支持此 mutation');
  const fields = block.fields ?? {}, inputs = block.inputs ?? {};
  if (!object(fields) || !object(inputs)) fail(block.opcode, '字段或输入无效');
  const allowedFields = spec.menu ? [spec.menu.field] : spec.sourceField ? [spec.sourceField.field] : [];
  if (Object.keys(fields).some(name => !allowedFields.includes(name)) || Object.keys(inputs).some(name => !spec.inputs.includes(name))) fail(block.opcode, '含未知参数');
  if (spec.menu) {
    if (!menuValue(fields[spec.menu.field], spec)) fail(block.opcode, `菜单 ${spec.menu.field} 的值无效`);
  } else if (spec.sourceField && Object.hasOwn(fields, spec.sourceField.field)) {
    const name = spec.sourceField.field, value = fields[name];
    if (Object.hasOwn(inputs, name)) fail(block.opcode, `字段和输入 ${name} 同时存在`);
    const childSpec = byOpcode.get(spec.sourceField.menuOpcode);
    if (spec.sourceField.color ? !Array.isArray(value) || value.length > 3 || typeof value[0] !== 'string' || !/^#[0-9a-f]{6}$/i.test(value[0]) : !menuValue(value, childSpec!)) fail(block.opcode, `菜单 ${name} 的值无效`);
    let id = 'ccraft-stage-menu-0', index = 0;
    while (Object.hasOwn(blocks, id)) id = `ccraft-stage-menu-${++index}`;
    const parent = Object.keys(blocks).find(id => blocks[id] === block)!;
    blocks[id] = { opcode: spec.sourceField.menuOpcode, next: null, parent, inputs: {}, fields: { [spec.sourceField.color ? 'COLOUR' : childSpec!.menu!.field]: value.slice(0, 2) }, shadow: true, topLevel: false };
    block.inputs = { ...inputs, [name]: [1, id] }; block.fields = {};
  }
  for (const [name, input] of Object.entries(inputs)) {
    if (!Array.isArray(input) || ![1, 2, 3].includes(input[0]) || input.length < 2 || input.length > 3 ||
      input.slice(1).some(child => child !== null && !(typeof child === 'string' ? object(blocks[child]) : Array.isArray(child) && [4, 5, 6, 7, 8, 9, 10, 11, 12, 13].includes(child[0])))) fail(block.opcode, `输入 ${name} 无效或引用缺失`);
  }
  block.opcode = spec.opcode;
  return { extension: spec.extension };
}

export function normalizeNativeStageMonitor(monitor: Json, mode: string): { extension: string | null } | null {
  const spec = byOpcode.get(monitor.opcode);
  if (!spec) return null;
  if (mode !== 'realtime' || !spec.reporter) fail(monitor.opcode, '不支持此监视器');
  const params = monitor.params ?? {};
  if (!object(params) || Object.keys(params).some(name => !spec.inputs.includes(name)) || spec.inputs.some(name => !Object.hasOwn(params, name)) ||
    Object.values(params).some(value => !['string', 'number', 'boolean'].includes(typeof value)) || monitor.mutation !== undefined) fail(monitor.opcode, '监视器参数无效');
  if (spec.opcode === 'videoSensing_videoOn' && (!attribute.includes(String(params.ATTRIBUTE)) || !subject.includes(String(params.SUBJECT)))) fail(monitor.opcode, '监视器菜单值无效');
  if (spec.opcode === 'translate_getTranslate' && !languages.includes(String(params.LANGUAGE))) fail(monitor.opcode, '监视器语言值无效');
  // Native get-monitor-id derives extension monitor identity from canonical opcode
  // and argument values. Keep layout/state, and avoid an orphan legacy-dot monitor.
  monitor.params = Object.fromEntries(spec.inputs.map(name => [name, params[name]]));
  monitor.id = spec.opcode + spec.inputs.map(name => '_' + String(params[name])).join('');
  monitor.opcode = spec.opcode;
  return { extension: spec.extension };
}
