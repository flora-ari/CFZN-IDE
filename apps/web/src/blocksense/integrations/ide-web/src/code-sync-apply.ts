import type { CodeBlockPlan, CodeBlockOperation } from '../../../contracts/accepted-code-sync.ts';
import { nativeCodeTypes } from './native-code-facts.ts';

/** Bounded placement in surface coordinates; existing blocks never move. */
export function placeCodeRoot(workspace: any, block: any) {
  const metrics = workspace.getMetrics?.(), scale = workspace.scale || 1;
  const roots = workspace.getTopBlocks(false).filter((entry: any) => entry !== block);
  const bounds = roots.map((entry: any) => ({ ...entry.getRelativeToSurfaceXY(), ...entry.getHeightWidth() }));
  const size = block.getHeightWidth();
  if (metrics?.viewWidth > 0 && metrics?.viewHeight > 0) {
    const left = metrics.viewLeft / scale + 24, top = metrics.viewTop / scale + 24;
    const width = metrics.viewWidth / scale - 48, height = metrics.viewHeight / scale - 48;
    for (let row = 0; row < 8; row++) for (let column = 0; column < 8; column++) {
      const x = left + column * (size.width + 24), y = top + row * (size.height + 24);
      if (x + size.width > left + width || y + size.height > top + height) continue;
      if (bounds.some((r: any) => x < r.x + r.width + 16 && x + size.width + 16 > r.x && y < r.y + r.height + 16 && y + size.height + 16 > r.y)) continue;
      const current = block.getRelativeToSurfaceXY(); block.moveBy(x - current.x, y - current.y); return;
    }
  }
  const x = Math.max(24, ...bounds.map((r: any) => r.x + r.width + 40)), current = block.getRelativeToSurfaceXY();
  block.moveBy(x - current.x, 40 - current.y); workspace.centerOnBlock?.(block.id);
}

/** Only objects and connection splices created by this transaction are owned. */
export class NativeCodeApply {
  readonly group = `blocksense-code-${crypto.randomUUID()}`;
  private created: any[] = [];
  private splices: { connection: any; old: any; inserted: any }[] = [];
  private root: any; private loop: any;
  private B: any; private workspace: any; private plan: CodeBlockPlan; private templates: Element[];
  private queue?: any[]; private undoBefore: any[] = []; private redoBefore: any[] = [];
  constructor(B: any, workspace: any, plan: CodeBlockPlan, templates: Element[]) {
    this.B = B; this.workspace = workspace; this.plan = plan; this.templates = templates;
    this.root = plan.rootId ? workspace.getBlockById(plan.rootId) : null;
    if (this.root) for (let b = this.root.getNextBlock(); b; b = b.getNextBlock()) if (b.type === nativeCodeTypes.LOOP) this.loop = b;
  }
  private connect(connection: any, block: any) {
    const previous = block.previousConnection, old = connection?.targetConnection;
    if (!connection || !previous || !connection.checkType_(previous) || old && (!block.nextConnection || !block.nextConnection.checkType_(old))) throw new Error('Native connection unavailable');
    this.splices.push({ connection, old, inserted: block });
    if (old) connection.disconnect();
    connection.connect(previous);
    if (old) block.nextConnection.connect(old);
  }
  private insertion(operation: Extract<CodeBlockOperation, { kind: 'insert' }>) {
    if (operation.beforeId) {
      const before = this.workspace.getBlockById(operation.beforeId);
      if (!before || before.getRootBlock() !== this.root) throw new Error('Stale statement');
      return before.previousConnection?.targetConnection;
    }
    if (operation.scope === 'setup' && this.loop) return this.loop.previousConnection?.targetConnection;
    const first = operation.scope === 'setup' ? this.root : this.loop;
    if (!first) throw new Error('Missing scope root');
    let connection = operation.scope === 'setup' ? first.nextConnection : first.getInput('SUBSTACK')?.connection;
    const seen = new Set();
    while (connection?.targetBlock()) { const next = connection.targetBlock(); if (seen.has(next)) throw new Error('Cyclic native chain'); seen.add(next); connection = next.nextConnection; }
    return connection;
  }
  commit() {
    if (this.B.Events.getGroup?.() || !this.B.Events.isEnabled() || !Array.isArray(this.B.Events.FIRE_QUEUE_) || !Array.isArray(this.workspace.undoStack_) || !Array.isArray(this.workspace.redoStack_)) throw new Error('Native event boundary unavailable');
    this.queue = this.B.Events.FIRE_QUEUE_; this.undoBefore = [...this.workspace.undoStack_]; this.redoBefore = [...this.workspace.redoStack_];
    this.B.Events.setGroup(this.group);
    try {
      this.plan.operations.forEach((operation, index) => {
        const before = new Set(this.workspace.getAllBlocks(false));
        let block: any;
        try { block = this.B.Xml.domToBlock(this.templates[index].cloneNode(true), this.workspace); }
        finally { for (const item of this.workspace.getAllBlocks(false)) if (!before.has(item) && !this.created.includes(item)) this.created.push(item); }
        if (operation.kind === 'ensure-start') {
          if (this.root || block.type !== nativeCodeTypes.START) throw new Error('Duplicate startup');
          this.root = block;
          placeCodeRoot(this.workspace, block);
        } else if (operation.kind === 'ensure-loop') {
          if (this.loop) throw new Error('Duplicate loop');
          this.connect(this.insertion({ kind: 'insert', scope: 'setup', beforeId: null, statement: { kind: 'delay', milliseconds: 0 } }), block); this.loop = block;
        } else this.connect(this.insertion(operation), block);
      });
    } finally { this.B.Events.setGroup(false); }
  }
  rollback() {
    if (!this.created.length) return;
    const B = this.B, oldGroup = B.Events.getGroup?.(), oldRecordUndo = B.Events.recordUndo;
    const pendingOnly = this.queue === B.Events.FIRE_QUEUE_ && Array.isArray(this.queue) && this.queue.some(event => event.group === this.group) && !this.workspace.undoStack_.some((event: any) => event.group === this.group);
    if (pendingOnly) B.Events.disable();
    else { B.Events.recordUndo = false; B.Events.setGroup(this.group + '-compensate'); }
    try {
      for (const splice of [...this.splices].reverse()) {
        if (splice.connection.targetBlock() === splice.inserted) splice.connection.disconnect();
        if (splice.old?.targetConnection === splice.inserted.nextConnection) splice.old.disconnect();
        if (splice.old && !splice.connection.isConnected() && !splice.old.isConnected()) splice.connection.connect(splice.old);
      }
      for (const block of [...this.created].reverse()) if (this.workspace.getBlockById(block.id)) block.dispose(false);
      // Filter only our still-pending events; preserve all preceding native history.
      for (const stack of [B.Events.FIRE_QUEUE_, this.workspace.undoStack_, this.workspace.redoStack_]) if (Array.isArray(stack)) for (let i = stack.length - 1; i >= 0; i--) if (stack[i].group === this.group) stack.splice(i, 1);
      if (!pendingOnly && this.workspace.undoStack_.length === this.undoBefore.length && this.workspace.undoStack_.every((event: any, index: number) => event === this.undoBefore[index]) && !this.workspace.redoStack_.length) this.workspace.redoStack_.push(...this.redoBefore);
      this.splices = []; this.created = [];
    } finally { B.Events.recordUndo = oldRecordUndo; B.Events.setGroup(oldGroup || false); if (pendingOnly) B.Events.enable(); }
    if (!pendingOnly) throw new Error('Native events were delivered; inverse compensation queued');
  }
}
