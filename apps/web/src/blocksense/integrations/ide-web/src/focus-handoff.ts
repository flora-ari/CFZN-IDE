/** Event order, not wall-clock time: a later deliberate focus outranks old hover. */
export class FocusIntent {
  private sequence = 0;
  private entered = 0;
  private focused = 0;
  private inside = false;
  pointer(inside: boolean) { if (inside && !this.inside) this.entered = ++this.sequence; this.inside = inside; }
  focus() { this.focused = ++this.sequence; }
  containsPointer() { return this.inside; }
  allows() { return this.inside && this.entered > this.focused; }
}

function editable(element: Element) {
  return !!element.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"],[role="combobox"],[role="searchbox"],[role="spinbutton"]');
}
export function passiveFocus(document: Document, editorInput: (target: EventTarget | null) => boolean, childFrame: Element | null) {
  const active = document.activeElement;
  if (!active || active === document.body || active === document.documentElement || active === childFrame) return true;
  if (editorInput(active)) return true;
  if (editable(active)) return false;
  return active.matches('button,[role="tab"]') && !!active.closest('.cfzn-mode-controls,.cfzn-code-tabs,.cfzn-project-tools');
}

/** Same-origin UI only. Both windows receive the original trusted key event. */
export function installFocusHandoff(document: Document, options: {
  pointerTarget(target: EventTarget | null): boolean; editorInput(target: EventTarget | null): boolean;
}) {
  const child = document.defaultView!, windows: Window[] = [child], intent = new FocusIntent();
  let parent: Window | undefined, frame: Element | null = null, preparing = false, attached = false;
  try {
    if (child.parent !== child && child.parent.location.origin === child.location.origin) {
      parent = child.parent; frame = child.frameElement; windows.push(parent);
    }
  } catch { /* Cross-origin hosts retain their normal keyboard behavior. */ }
  const pointer = (event: Event) => { if (event.isTrusted) intent.pointer(options.pointerTarget(event.target)); };
  const out = (event: Event) => { if (event.isTrusted) intent.pointer(options.pointerTarget((event as PointerEvent).relatedTarget)); };
  const focus = () => { if (!preparing) intent.focus(); };
  const attach = () => { if (attached) return; attached = true; for (const surface of windows) {
    surface.addEventListener('pointermove', pointer, true); surface.addEventListener('pointerover', pointer, true); surface.addEventListener('pointerout', out, true);
    surface.addEventListener('pointerdown', focus, true); surface.addEventListener('focusin', focus, true); surface.addEventListener('focus', focus, true);
  } };
  const detach = () => { if (!attached) return; attached = false; intent.pointer(false); for (const surface of windows) {
    surface.removeEventListener('pointermove', pointer, true); surface.removeEventListener('pointerover', pointer, true); surface.removeEventListener('pointerout', out, true);
    surface.removeEventListener('pointerdown', focus, true); surface.removeEventListener('focusin', focus, true); surface.removeEventListener('focus', focus, true);
  } };
  attach();
  return {
    windows,
    pointerInside: () => intent.containsPointer(),
    pageFocused: () => !(parent ?? child).document.hidden && (parent ?? child).document.hasFocus() && (child.parent === child || !!child.frameElement?.isConnected),
    allowed: () => intent.allows() && passiveFocus(document, options.editorInput, null) && (!parent || passiveFocus(parent.document, () => false, frame)),
    prepare(action: () => boolean) { preparing = true; try { return action(); } finally { preparing = false; } },
    resume: attach, pause: detach, dispose: detach,
  };
}
