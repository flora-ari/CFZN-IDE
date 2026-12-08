import type { EditorMetadata } from './editor-archive';
import { defaultEditorMetadata, validateEditorMetadata } from './editor-archive.ts';
import type{CppPreviewController}from'./cpp-preview-controller.ts';
import type{cppTypeEditor}from'./compat/cpp/type-editor.ts';
import type{Diagnostic}from'./compat/cpp/types.ts';

export type EditorMode = 'programming' | 'upload';
export class ModeController {
  private observedCode?: { locked: boolean; value: string };
  transitioning = false;
  error = '';
  codeVisible = true;
  cpp?:CppPreviewController;
  cppTypes?:ReturnType<typeof cppTypeEditor>;
  locateCpp?:(diagnostic:Diagnostic)=>void;
  private suppress = 0;
  private listeners = new Set<() => void>();
  private vm: any;
  private getStore: () => any;
  private busy: () => string;
  private changed: () => void;
  private beforeChange: (mode: EditorMode) => string;
  constructor(vm: any, getStore: () => any, busy: () => string, changed: () => void, beforeChange: (mode: EditorMode) => string = () => '') {
    this.vm = vm; this.getStore = getStore; this.busy = busy; this.changed = changed; this.beforeChange = beforeChange;
  }
  get editorMode(): EditorMode { return this.vm.runtime.isRealtimeMode() ? 'programming' : 'upload'; }
  private nativeCode() { return this.getStore()?.getState().scratchGui.code; }
  get codeMode(): EditorMetadata['codeMode'] { return this.nativeCode()?.isCodeEditorLocked === false ? 'manual' : 'generated'; }
  get selectedSource(): string { return this.nativeCode()?.codeEditorValue ?? ''; }
  get protocolActive() { return this.vm.runtime.getDevice().deviceId === 'arduinoUno' && this.editorMode === 'programming' && this.vm.getPeripheralIsConnected('arduinoUno'); }
  subscribe(fn: () => void) { this.listeners.add(fn); return () => { this.listeners.delete(fn); }; }
  publish = () => this.listeners.forEach(fn => fn());
  metadata(): EditorMetadata { return { version: 1, codeMode: this.codeMode, ...(this.codeMode === 'manual' ? { manualSource: this.selectedSource } : {}) }; }
  async chooseMode(mode: EditorMode) {
    if (mode === this.editorMode || this.transitioning) return;
    const reason = this.busy(); if (reason) { this.error = reason; this.publish(); return; }
    try {
      const issue = this.beforeChange(mode);
      if (issue) { this.error = issue; this.publish(); return; }
    } catch (error) { this.error = String(error); this.publish(); return; }
    this.transitioning = true; this.error = ''; this.publish();
    try {
      this.vm.stopAll(); this.vm.runtime.setRealtimeMode(mode === 'programming');
      await new Promise(resolve => setTimeout(resolve, 40));
      if (this.editorMode !== mode) throw new Error('模式切换未完成。');
      window.dispatchEvent(new Event('resize'));
    } catch (e) { this.error = String(e); }
    finally { this.transitioning = false; this.publish(); }
  }
  async restore(metadata: EditorMetadata = defaultEditorMetadata()) {
    const state = validateEditorMetadata(metadata); this.suppress++;
    try {
      this.error = '';
      // The archive sidecar can restore an explicitly saved edited value. Normal
      // lock/unlock and mode changes remain entirely owned by the native GUI.
      await new Promise(resolve => setTimeout(resolve, 50));
      const store = this.getStore();
      if (store) {
        if (this.nativeCode().isCodeEditorLocked !== (state.codeMode === 'generated')) store.dispatch({ type: 'scratch-gui/code/TOGGLE_LOCK' });
        if (state.codeMode === 'manual') store.dispatch({ type: 'scratch-gui/code/UPDATE_CODE', value: state.manualSource });
      }
      this.nativeUpdated();
    } finally { this.suppress--; }
  }
  nativeUpdated() {
    const code = this.nativeCode(); if (!code) return;
    const current = { locked: !!code.isCodeEditorLocked, value: code.codeEditorValue };
    const before = this.observedCode;
    if (before?.locked === current.locked && before.value === current.value) return;
    this.observedCode = current;
    if (before && !this.suppress && (before.locked !== current.locked || !current.locked && before.value !== current.value)) this.changed();
    this.publish();
  }
  get disabledReason() { return this.transitioning ? '正在切换模式…' : this.busy(); }
}
