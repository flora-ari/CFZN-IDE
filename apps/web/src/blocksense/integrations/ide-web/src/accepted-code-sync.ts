import type { AcceptedCodeEdit, AcceptedCodeSyncPort, PreparedCodeSync, CodeBlockPlan } from '../../../contracts/accepted-code-sync.ts';
import { planAcceptedCode } from './code-block-plan.ts';
import { canonicalJson } from '../../../packages/sdk/src/index.ts';
import { codeGraph, NativeCodeTemplates, nativeCodeRoots } from './native-code-facts.ts';
import { NativeCodeApply } from './code-sync-apply.ts';
import { CodeSyncHistory } from './code-sync-history.ts';

/** Workspace-scoped port. The planner never receives native objects or XML. */
export class NativeAcceptedCodeSync implements AcceptedCodeSyncPort {
  private history: CodeSyncHistory; private disposed = false; private lastBinding: string;
  private B: any; private workspace: any; private toolbox: () => string; private binding: () => string; private revision: () => number;
  constructor(B: any, workspace: any, toolbox: () => string, binding: () => string, revision: () => number) {
    this.B = B; this.workspace = workspace; this.toolbox = toolbox; this.binding = binding; this.revision = revision;
    this.lastBinding = binding(); this.history = new CodeSyncHistory(B, workspace, binding);
  }
  sync() { const current = this.binding(); if (current !== this.lastBinding) this.history.clear(); this.lastBinding = current; }
  prepare(edit: AcceptedCodeEdit): PreparedCodeSync {
    if (this.disposed || this.workspace.isDragging?.() || this.workspace.currentGesture_ || this.B.Events.getGroup?.()) throw new Error('Native workspace busy');
    const binding = this.binding(), revision = this.revision(), toolbox = this.toolbox();
    const existingCount = this.workspace.getAllBlocks(false).length;
    if (existingCount > 5000) return { plan: { status: 'unsupported', rootId: null, operations: [], unmapped: [{ start: 0, end: edit.after.length, reason: 'unsupported-capability' }] },
      valid: () => !this.disposed && binding === this.binding() && revision === this.revision(), commit: () => undefined, rollback: () => undefined };
    const beforeGraph = codeGraph(this.B, this.workspace);
    const native = new NativeCodeTemplates(this.B, this.workspace, toolbox);
    let plan: CodeBlockPlan, templates: Element[];
    try {
      plan = planAcceptedCode({ ...edit, roots: nativeCodeRoots(this.workspace), capabilities: native.capabilities });
      if (plan.operations.length > 64) plan = { ...plan, status: 'unsupported', operations: [], unmapped: [{ start: 0, end: edit.after.length, reason: 'unsupported-capability' }] };
      const rejected = new Set<string>(), xml = new Map<object, Element>();
      for (const operation of plan.operations) {
        try { xml.set(operation, native.xml(operation)); }
        catch { rejected.add(operation.kind === 'insert' ? operation.scope : operation.kind === 'ensure-loop' ? 'loop' : 'all'); }
      }
      if (rejected.size) plan = { ...plan, status: 'partial', operations: plan.operations.filter(operation => !rejected.has('all') && !(operation.kind === 'ensure-loop' && rejected.has('loop')) && !(operation.kind === 'insert' && rejected.has(operation.scope))),
        unmapped: [...plan.unmapped, { start: 0, end: edit.after.length, reason: 'unsupported-capability' }] };
      templates = plan.operations.map(operation => xml.get(operation)!);
      if (existingCount + templates.reduce((count, template) => count + 1 + template.querySelectorAll('block,shadow').length, 0) > 5000) {
        plan = { ...plan, status: 'unsupported', operations: [], unmapped: [...plan.unmapped, { start: 0, end: edit.after.length, reason: 'unsupported-capability' }] }; templates = [];
      }
    }
    finally { native.dispose(); }
    const apply = new NativeCodeApply(this.B, this.workspace, plan, templates);
    let committed = false, rolledBack = false;
    const graphCurrent = () => !this.disposed && binding === this.binding() && toolbox === this.toolbox() && beforeGraph === codeGraph(this.B, this.workspace) && !this.workspace.isDragging?.() && !this.workspace.currentGesture_ && !this.B.Events.getGroup?.();
    return {
      plan,
      valid: () => !committed && !rolledBack && revision === this.revision() && graphCurrent(),
      commit: (editor, beforeAlternativeVersion, afterAlternativeVersion) => {
        if (committed || rolledBack || !graphCurrent() || editor.getModel()?.getValue() !== edit.after || editor.getModel()?.getAlternativeVersionId() !== afterAlternativeVersion) throw new Error('Code sync expired');
        committed = true;
        if (!plan.operations.length) return;
        apply.commit();
        this.history.associate({ editor, model: editor.getModel(), beforeText: edit.before, afterText: edit.after,
          beforeVersion: beforeAlternativeVersion, afterVersion: afterAlternativeVersion, group: apply.group, beforeGraph,
          afterGraph: codeGraph(this.B, this.workspace), binding });
      },
      rollback: () => { if (rolledBack) return; rolledBack = true; this.history.remove(apply.group); apply.rollback(); },
    };
  }
  dispose() { this.disposed = true; this.history.dispose(); }
}

export function codeSyncBinding(native: { documentId: number; targetId: string; editorMode: string; codeMode: string; boardId: string | null; contextKey: string; allowed: boolean }, project: unknown, enabled: boolean) {
  return canonicalJson([native.documentId, native.targetId, native.editorMode, native.codeMode, native.boardId, native.contextKey, native.allowed, project, enabled]);
}
