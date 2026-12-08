import type { TextContext, ContextBase, CompletionAction } from '../../../contracts/completion.ts';
import { sha256 } from '../../../packages/sdk/src/index.ts';
import { HoverRegion } from './hover.ts';
export interface TextCapture { context: TextContext; model: any; version: number; text: string; offset: number }
export class TextPort {
  editor: any;
  private subscriptions: { dispose(): void }[] = [];
  private hover?: HoverRegion;
  constructor(editor: any, changed: () => void) {
    this.editor = editor;
    const host = editor.getDomNode?.(); if (host) this.hover = new HoverRegion(() => editor.getDomNode(), host.ownerDocument, changed, true, target => this.pointerTarget(target));
    for (const event of ['onDidChangeModelContent', 'onDidChangeCursorSelection', 'onDidChangeModel', 'onDidDispose', 'onDidFocusEditorText', 'onDidBlurEditorText', 'onDidCompositionStart', 'onDidCompositionEnd']) {
      const subscription = editor[event]?.(changed); if (subscription) this.subscriptions.push(subscription);
    }
  }
  writable() { return !!this.editor.getModel() && !this.editor.getRawOptions?.().readOnly && this.editor.getSelection()?.isEmpty(); }
  atLineEnd() { const model = this.editor.getModel(), position = this.editor.getPosition(); return !!model && !!position && position.column === model.getLineMaxColumn(position.lineNumber); }
  owns(target: EventTarget | null) { return !!this.editor.hasTextFocus?.() && this.editor.getDomNode()?.contains(target); }
  hovered() { return this.hover?.hovered() ?? false; }
  pointerInside() { return this.hover?.containsPointer() ?? false; }
  editorInput(target: EventTarget | null) { return target === this.host()?.querySelector('textarea.inputarea'); }
  pointerTarget(target: EventTarget | null) {
    const element = target as Element | null, host = this.host();
    if (!element?.closest || !host?.contains(element)) return false;
    return !element.closest('.find-widget,.suggest-widget,.parameter-hints-widget,.monaco-menu-container') &&
      (!element.closest('input,textarea,select,[contenteditable=true],[role=textbox],[role=combobox]') || this.editorInput(element));
  }
  focus() { this.host()?.ownerDocument.defaultView?.focus(); this.editor.focus(); }
  host() { return this.editor.getDomNode?.() as HTMLElement | undefined; }
  fingerprint() {
    const model = this.editor.getModel(), selection = this.editor.getSelection();
    return JSON.stringify([model?.uri?.toString(), model?.getVersionId(), selection?.startLineNumber, selection?.startColumn, selection?.endLineNumber, selection?.endColumn, this.writable()]);
  }
  async capture(base: ContextBase): Promise<TextCapture> {
    if (base.editorMode !== 'upload' || base.codeMode !== 'manual' || !this.writable() || !this.atLineEnd()) throw new Error('请在手动代码区行尾获取建议。');
    const model = this.editor.getModel(), text = model.getValue(), version = model.getVersionId(), offset = model.getOffsetAt(this.editor.getPosition());
    // Array.from protects Unicode scalar boundaries while offsets remain full-document UTF-16.
    const prefix = [...text.slice(0, offset)].slice(-8000).join(''), suffix = [...text.slice(offset)].slice(0, 2000).join('');
    return { model, version, text, offset, context: { ...base, editorMode: 'upload', codeMode: 'manual', kind: 'text', language: 'cpp', prefix, suffix, cursorOffset: offset, sourceHash: await sha256(text) } };
  }
  insert(action: Extract<CompletionAction, { kind: 'insertText' }>, capture: TextCapture) {
    const model = this.editor.getModel();
    if (!this.writable() || !this.atLineEnd() || /[\r\n]/.test(action.text) || model !== capture.model || model.getVersionId() !== capture.version || model.getValue() !== capture.text || model.getOffsetAt(this.editor.getPosition()) !== capture.offset || action.cursorOffset !== capture.offset || action.sourceHash !== capture.context.sourceHash) throw new Error('代码已变化，请重新获取建议。');
    const next = capture.text.slice(0, capture.offset) + action.text + capture.text.slice(capture.offset);
    if (new TextEncoder().encode(next).length > 1024 * 1024) throw new Error('插入后手动源码超过 1 MiB。');
    const position = model.getPositionAt(capture.offset);
    this.editor.pushUndoStop();
    const accepted = this.editor.executeEdits('blocksense', [{ range: { startLineNumber: position.lineNumber, startColumn: position.column, endLineNumber: position.lineNumber, endColumn: position.column }, text: action.text, forceMoveMarkers: true }]);
    this.editor.pushUndoStop();
    if (accepted === false || model.getValue() !== next) throw new Error('代码插入失败，请重新获取建议。');
    this.editor.focus();
  }
  dispose() { this.hover?.dispose(); for (const subscription of this.subscriptions) subscription.dispose(); this.subscriptions = []; }
}
