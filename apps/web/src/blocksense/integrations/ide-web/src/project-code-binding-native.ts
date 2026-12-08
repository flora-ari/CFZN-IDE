import type { NativeCodeStatement } from '../../../contracts/accepted-code-sync.ts';
import { codeGraph, NativeCodeTemplates, nativeCodeRoots, nativeCodeStatement, nativeCodeTypes } from './native-code-facts.ts';
import { placeCodeRoot } from './code-sync-apply.ts';
import { inspectCodeSource } from './code-block-plan.ts';
import { sourceScope, statementsEqual, statementKey } from './project-code-binding-semantics.ts';
import type { ProjectBindingPlan, BindingGraphChange } from './project-code-binding-semantics.ts';

/** Local native transaction: no workspace reload, generator patch or VM mutation. */
export class NativeProjectBindingTransaction {
  readonly group = `blocksense-binding-${crypto.randomUUID()}`;
  private B: any; private workspace: any; private plan: ProjectBindingPlan;
  private xml = new Map<object, Element>(); private startXml?: Element; private loopXml?: Element;
  private caps: NativeCodeTemplates['capabilities'];
  private beforeGraph: string; private lastGraph = ''; private begun = false; private rolledBack = false;
  private created = new Set<string>(); private removed = new Map<string, Element>();
  private fields: { id: string; field: string; before: string; after: string }[] = [];
  private rootId: string | null; private loopId: string | null;
  private oldRoot: string | null; private oldLoop: string | null;
  private queue: any; private undoBefore: any[] = []; private redoBefore: any[] = [];
  constructor(B: any, workspace: any, toolbox: string, plan: ProjectBindingPlan) {
    this.B = B; this.workspace = workspace; this.plan = plan;
    this.beforeGraph = codeGraph(B, workspace);
    const root = nativeCodeRoots(workspace)[0];
    this.rootId = this.oldRoot = root?.id ?? null; this.loopId = this.oldLoop = root?.loop?.id ?? null;
    const templates = new NativeCodeTemplates(B, workspace, toolbox);
    this.caps = templates.capabilities;
    try {
      if (plan.ensureStart) this.startXml = templates.xml({ kind: 'ensure-start' });
      if (plan.ensureLoop) this.loopXml = templates.xml({ kind: 'ensure-loop' });
      for (const change of plan.graph) for (const row of change.after) {
        // Validate updated fields through the same real native template as new blocks.
        const xml = templates.xml({ kind: 'insert', scope: change.scope, beforeId: null, statement: row.statement });
        if (!row.id) this.xml.set(row, xml);
      }
      const extra = [...this.xml.values(), ...(this.startXml ? [this.startXml] : []), ...(this.loopXml ? [this.loopXml] : [])].reduce((n, xml) => n + 1 + xml.querySelectorAll('block,shadow').length, 0);
      if (workspace.getAllBlocks(false).length + extra > 5000) throw new Error('Binding graph budget');
    } finally { templates.dispose(); }
    this.check();
  }
  private check() {
    if (this.workspace.getAllBlocks(false).length > 5000) throw new Error('Binding graph budget');
    const roots = nativeCodeRoots(this.workspace);
    if (roots.length > 1 || roots[0]?.ambiguous) throw new Error('Ambiguous native scope');
    for (const change of this.plan.graph) {
      const facts = change.scope === 'setup' ? roots[0]?.setup ?? [] : roots[0]?.loop?.statements ?? [];
      if (facts.length !== change.before.length || facts.some((row, i) => !row.statement || row.id !== change.before[i].id || statementKey(row.statement) !== statementKey(change.before[i].statement))) throw new Error('Native binding changed');
      for (const row of change.before) {
        const block = this.workspace.getBlockById(row.id);
        // Native supported inputs are owned shadows. Never delete a user reporter subtree.
        for (const input of block?.inputList ?? []) {
          const child = input.connection?.targetBlock?.();
          if (child && (!child.isShadow() || child.getChildren(false).some((item: any) => !item.isShadow()))) throw new Error('Unowned native input');
          if (child && !((block.type === nativeCodeTypes.WAIT && input.name === 'DURATION' && ['math_number', 'math_positive_number', 'math_whole_number'].includes(child.type)) || (block.type === nativeCodeTypes.WRITE && input.name === 'LEVEL' && child.type === 'arduino_pin_menu_level'))) throw new Error('Unknown native shadow');
        }
        if (!change.after.some(next => next.id === row.id)) {
          const hasComment = (item: any) => !!(item.getCommentText?.() || item.comment?.getText?.() || item.data);
          if (hasComment(block) || (block.inputList ?? []).some((input: any) => input.connection?.targetBlock?.()?.getDescendants(false).some(hasComment))) throw new Error('User annotations prevent binding deletion');
        }
      }
    }
  }
  valid() { return !this.begun && !this.rolledBack && this.beforeGraph === codeGraph(this.B, this.workspace) && !this.workspace.isDragging?.() && !this.workspace.currentGesture_ && !this.B.Events.getGroup?.(); }
  private make(xml: Element) {
    const before = new Set(this.workspace.getAllBlocks(false).map((block: any) => block.id)); let block;
    try { block = this.B.Xml.domToBlock(xml.cloneNode(true), this.workspace); }
    finally { for (const item of this.workspace.getAllBlocks(false)) if (!before.has(item.id)) this.created.add(item.id); }
    return block;
  }
  private connect(connection: any, block: any) {
    if (!connection || !block?.previousConnection || connection.isConnected() || block.previousConnection.isConnected() || !connection.checkType_(block.previousConnection)) throw new Error('Invalid native binding connection');
    connection.connect(block.previousConnection);
  }
  private field(block: any, name: string, value: string) {
    const before = String(block.getFieldValue(name)); if (before === value) return;
    this.fields.push({ id: block.id, field: name, before, after: value }); block.setFieldValue(value, name);
    if (String(block.getFieldValue(name)) !== value) throw new Error('Native field rejected binding');
  }
  private update(block: any, statement: NativeCodeStatement) {
    const old = nativeCodeStatement(block); if (!old || old.kind !== statement.kind) throw new Error('Native statement kind changed');
    if (statement.kind === 'delay') this.field(block.getInputTargetBlock('DURATION'), 'NUM', String(statement.milliseconds / 1000));
    else {
      this.field(block, 'PIN', statement.pin);
      if (statement.kind === 'pin-mode') this.field(block, 'MODE', statement.mode);
      else this.field(block.getInputTargetBlock('LEVEL'), 'level', statement.level);
    }
    if (statementKey(nativeCodeStatement(block)!) !== statementKey(statement)) throw new Error('Native statement failed round trip');
  }
  private entrance(change: BindingGraphChange) {
    return change.scope === 'setup' ? this.workspace.getBlockById(this.rootId)?.nextConnection : this.workspace.getBlockById(this.loopId)?.getInput('SUBSTACK')?.connection;
  }
  private applyScope(change: BindingGraphChange) {
    for (const row of change.before) {
      const block = this.workspace.getBlockById(row.id);
      if (block.previousConnection?.isConnected()) block.previousConnection.disconnect();
      if (block.nextConnection?.isConnected()) block.nextConnection.disconnect();
    }
    // For an empty setup the entrance may currently target the existing loop.
    const entrance = this.entrance(change); if (entrance?.isConnected()) entrance.disconnect();
    let connection = entrance;
    for (const row of change.after) {
      const block = row.id ? this.workspace.getBlockById(row.id) : this.make(this.xml.get(row)!);
      if (row.id) this.update(block, row.statement);
      this.connect(connection, block); connection = block.nextConnection;
    }
    if (change.scope === 'setup' && this.loopId) this.connect(connection, this.workspace.getBlockById(this.loopId));
    for (const row of change.before) if (!change.after.some(next => next.id === row.id)) {
      const block = this.workspace.getBlockById(row.id);
      this.removed.set(row.id, this.B.Xml.blockToDom(block).cloneNode(true));
      block.dispose(false);
    }
  }
  commit() {
    const B = this.B, workspace = this.workspace;
    if (!this.valid() || !B.Events.isEnabled() || !Array.isArray(B.Events.FIRE_QUEUE_) || !Array.isArray(workspace.undoStack_) || !Array.isArray(workspace.redoStack_)) throw new Error('Native binding boundary unavailable');
    this.check(); this.begun = true; this.queue = B.Events.FIRE_QUEUE_;
    this.undoBefore = [...workspace.undoStack_]; this.redoBefore = [...workspace.redoStack_];
    B.Events.setGroup(this.group);
    try {
      if (this.startXml) { const root = this.make(this.startXml); this.rootId = root.id; placeCodeRoot(workspace, root); }
      if (this.loopXml) {
        const loop = this.make(this.loopXml); this.loopId = loop.id;
        let last = workspace.getBlockById(this.rootId), count = 0;
        while (last?.getNextBlock()) { if (++count > 5000) throw new Error('Native cycle'); last = last.getNextBlock(); }
        this.connect(last?.nextConnection, loop);
      }
      for (const change of this.plan.graph) this.applyScope(change);
      // The real generator must preserve the projected sequence and constants.
      if (this.plan.graph.length || this.plan.ensureStart) {
        const generated = B.Arduino?.workspaceToCode?.(workspace);
        if (typeof generated !== 'string') throw new Error('Native generator unavailable');
        const facts = inspectCodeSource(generated, this.caps, true), roots = nativeCodeRoots(workspace);
        for (const change of this.plan.graph) {
          const scope = sourceScope(facts, change.scope), expected = change.after.map(row => row.statement);
          if (!scope || !statementsEqual(scope.statements.map(row => row.statement), expected)) throw new Error('Native generator is not reversible');
        }
        if (roots.length !== 1) throw new Error('Native root changed');
      }
    } finally { B.Events.setGroup(false); this.lastGraph = codeGraph(B, workspace); }
  }
  rollback() {
    if (!this.begun || this.rolledBack) return;
    if (codeGraph(this.B, this.workspace) !== this.lastGraph) throw new Error('Later graph edit prevents binding rollback');
    this.rolledBack = true;
    const B = this.B, workspace = this.workspace, oldGroup = B.Events.getGroup?.(), oldRecord = B.Events.recordUndo;
    const pending = this.queue === B.Events.FIRE_QUEUE_ && Array.isArray(this.queue) && this.queue.some((event: any) => event.group === this.group) && !workspace.undoStack_.some((event: any) => event.group === this.group);
    if (pending) B.Events.disable(); else { B.Events.recordUndo = false; B.Events.setGroup(this.group + '-compensate'); }
    try {
      // Recreate only deleted, previously bound statements with their original IDs/shadows.
      for (const [id, xml] of this.removed) if (!workspace.getBlockById(id)) B.Xml.domToBlock(xml.cloneNode(true), workspace);
      const touched = new Set([...this.created, ...this.plan.graph.flatMap(change => change.before.map(row => row.id)), ...this.plan.graph.flatMap(change => change.after.flatMap(row => row.id ? [row.id] : []))]);
      for (const id of touched) {
        const block = workspace.getBlockById(id);
        if (block?.previousConnection?.isConnected()) block.previousConnection.disconnect();
        if (block?.nextConnection?.isConnected()) block.nextConnection.disconnect();
      }
      for (const entry of [...this.fields].reverse()) {
        const block = workspace.getBlockById(entry.id);
        if (block && String(block.getFieldValue(entry.field)) === entry.after) block.setFieldValue(entry.before, entry.field);
      }
      for (const change of this.plan.graph) {
        let connection = change.scope === 'setup' ? workspace.getBlockById(this.oldRoot)?.nextConnection : workspace.getBlockById(this.oldLoop)?.getInput('SUBSTACK')?.connection;
        if (!connection) continue;
        if (connection.isConnected()) connection.disconnect();
        for (const row of change.before) { const block = workspace.getBlockById(row.id); this.connect(connection, block); connection = block.nextConnection; }
        if (change.scope === 'setup' && this.oldLoop) this.connect(connection, workspace.getBlockById(this.oldLoop));
      }
      // When only loop was created, its previous user setup chain remained in place.
      for (const id of [...this.created].reverse()) { const block = workspace.getBlockById(id); if (block) block.dispose(false); }
      for (const stack of [B.Events.FIRE_QUEUE_, workspace.undoStack_, workspace.redoStack_]) if (Array.isArray(stack)) for (let i = stack.length - 1; i >= 0; i--) if (stack[i].group === this.group) stack.splice(i, 1);
      if (workspace.undoStack_.length === this.undoBefore.length && workspace.undoStack_.every((event: any, i: number) => event === this.undoBefore[i]) && workspace.redoStack_.length === 0) workspace.redoStack_.push(...this.redoBefore);
    } finally { B.Events.recordUndo = oldRecord; B.Events.setGroup(oldGroup || false); if (pending) B.Events.enable(); }
    if (codeGraph(B, workspace) !== this.beforeGraph) throw new Error('Binding compensation incomplete');
  }
}
