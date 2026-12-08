import type { ArduinoRootFact, CodeBlockOperation, NativeCodeCapabilities, NativeCodeStatement } from '../../../contracts/accepted-code-sync.ts';
import { templateCopy } from './blocks.ts';

const START = 'event_whenarduinobegin', LOOP = 'control_forever', MODE = 'arduino_pin_setPinMode', WRITE = 'arduino_pin_setDigitalOutput', WAIT = 'control_wait';
export const nativeCodeTypes = { START, LOOP, MODE, WRITE, WAIT };
export function codeGraph(B: any, workspace: any): string {
  return workspace.getTopBlocks(false).map((block: any) => B.Xml.domToText(B.Xml.blockToDomWithXY(block))).sort().join('');
}
function options(block: any, field: string): string[] {
  const value = block?.getField(field);
  if (!value?.getOptions) return [];
  return value.getOptions(false).map((row: any[]) => String(row[1]));
}
function statement(block: any): NativeCodeStatement | null {
  if (block.disabled) return null;
  const pin = String(block.getFieldValue('PIN') ?? '');
  if (block.type === MODE) return { kind: 'pin-mode', pin, mode: String(block.getFieldValue('MODE')) };
  if (block.type === WRITE) {
    const level = block.getInputTargetBlock('LEVEL');
    if (level?.type !== 'arduino_pin_menu_level' || !level.isShadow()) return null;
    const value = level.getFieldValue('level');
    return value === 'HIGH' || value === 'LOW' ? { kind: 'digital-write', pin, level: value } : null;
  }
  if (block.type === WAIT) {
    const value = block.getInputTargetBlock('DURATION');
    if (!value?.isShadow() || !['math_number', 'math_positive_number', 'math_whole_number'].includes(value.type)) return null;
    const milliseconds = Number(value.getFieldValue('NUM')) * 1000;
    return Number.isSafeInteger(milliseconds) && milliseconds >= 0 ? { kind: 'delay', milliseconds } : null;
  }
  return null;
}
export { statement as nativeCodeStatement };
export function nativeCodeRoots(workspace: any): ArduinoRootFact[] {
  return workspace.getTopBlocks(false).filter((root: any) => root.type === START).map((root: any) => {
    const fact: ArduinoRootFact = { id: root.id, setup: [], loop: null, ambiguous: !!root.disabled };
    const seen = new Set<any>();
    const sequence = (first: any, loop: boolean) => {
      const rows: ArduinoRootFact['setup'] = [];
      for (let block = first; block; block = block.getNextBlock()) {
        if (seen.has(block) || seen.size > 5000) { fact.ambiguous = true; break; } seen.add(block);
        if (block.type === LOOP) {
          if (loop || fact.loop || block.getNextBlock() || block.disabled) { fact.ambiguous = true; break; }
          fact.loop = { id: block.id, statements: sequence(block.getInputTargetBlock('SUBSTACK'), true) };
        } else {
          if ((block.inputList as any[]).some(input => input.connection?.targetBlock()?.getDescendants(false).some((child: any) => child.type === LOOP))) fact.ambiguous = true;
          rows.push({ id: block.id, statement: statement(block) });
        }
      }
      return rows;
    };
    fact.setup = sequence(root.getNextBlock(), false); return fact;
  });
}

/** Only instantiated current toolbox templates supply menus and native shapes. */
export class NativeCodeTemplates {
  private isolated: any;
  private B: any;
  private templates = new Map<string, Element>();
  readonly capabilities: NativeCodeCapabilities;
  constructor(B: any, workspace: any, xml: string) {
    this.B = B;
    const document = new DOMParser().parseFromString(xml, 'application/xml');
    if (document.querySelector('parsererror')) throw new Error('Invalid toolbox');
    for (const node of document.querySelectorAll('block[type]')) {
      const type = node.getAttribute('type')!;
      if (!Object.values(nativeCodeTypes).includes(type) || node.closest('[disabled="true"]') || !B.Blocks[type]) continue;
      if (!this.templates.has(type)) this.templates.set(type, templateCopy(node));
    }
    this.isolated = new B.Workspace(); this.isolated.isFlyout = true; this.isolated.targetWorkspace = workspace;
    const caps: NativeCodeCapabilities = { startup: false, loop: false, delay: false, pinModes: [], outputPins: [], digitalLevels: false };
    B.Events.disable();
    try {
      for (const type of Object.values(nativeCodeTypes)) {
        try {
          const block = this.make(type); if (!block) continue;
          if (type === START) caps.startup = !!block.nextConnection && !block.previousConnection;
          if (type === LOOP) caps.loop = !!block.previousConnection && !!block.getInput('SUBSTACK')?.connection;
          if (type === WAIT) caps.delay = !!statement(block);
          if (type === MODE) caps.pinModes = options(block, 'PIN').map(pin => ({ pin, modes: options(block, 'MODE') }));
          if (type === WRITE) { const levels = options(block.getInputTargetBlock('LEVEL'), 'level'); caps.outputPins = options(block, 'PIN'); caps.digitalLevels = levels.includes('HIGH') && levels.includes('LOW'); }
        } catch { this.templates.delete(type); }
        finally { for (const root of this.isolated.getTopBlocks(false)) root.dispose(false); }
      }
    } catch (error) { this.isolated.dispose(); throw error; }
    finally { B.Events.enable(); }
    this.capabilities = caps;
  }
  private make(type: string) { const xml = this.templates.get(type); return xml ? this.B.Xml.domToBlock(templateCopy(xml), this.isolated) : null; }
  xml(operation: CodeBlockOperation): Element {
    const type = operation.kind === 'ensure-start' ? START : operation.kind === 'ensure-loop' ? LOOP : operation.statement.kind === 'pin-mode' ? MODE : operation.statement.kind === 'digital-write' ? WRITE : WAIT;
    this.B.Events.disable();
    try {
      const block = this.make(type); if (!block) throw new Error('Native template unavailable');
      try {
        if (operation.kind === 'insert') {
          const s = operation.statement;
          if (s.kind === 'pin-mode' || s.kind === 'digital-write') {
            if (!options(block, 'PIN').includes(s.pin)) throw new Error('Unavailable pin'); block.setFieldValue(s.pin, 'PIN');
            if (s.kind === 'pin-mode') { if (!options(block, 'MODE').includes(s.mode)) throw new Error('Unavailable mode'); block.setFieldValue(s.mode, 'MODE'); }
            else { const level = block.getInputTargetBlock('LEVEL'); if (!options(level, 'level').includes(s.level)) throw new Error('Unavailable level'); level.setFieldValue(s.level, 'level'); }
          } else block.getInputTargetBlock('DURATION').setFieldValue(String(s.milliseconds / 1000), 'NUM');
          if (JSON.stringify(statement(block)) !== JSON.stringify(s)) throw new Error('Native template cannot express statement');
        }
        return templateCopy(this.B.Xml.blockToDom(block));
      } finally { block.dispose(false); }
    } finally { this.B.Events.enable(); }
  }
  dispose() { this.B.Events.disable(); try { this.isolated.dispose(); } finally { this.B.Events.enable(); } }
}
