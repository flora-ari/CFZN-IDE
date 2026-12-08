/** Pointer ownership only; it grants preview eligibility, never keyboard focus. */
export class HoverRegion {
  private host: () => HTMLElement | null; private changed: () => void;
  private document: Document; private value = false; private inside = false;
  private leave?: ReturnType<typeof setTimeout>; private allowTextInput: boolean;
  private accepts: (target: Element) => boolean;
  constructor(host: () => HTMLElement | null, document: Document, changed: () => void, allowTextInput = false, accepts: (target: Element) => boolean = () => true) {
    this.host = host; this.document = document; this.changed = changed; this.allowTextInput = allowTextInput; this.accepts = accepts;
    document.addEventListener('pointermove', this.move, true); document.addEventListener('pointerover', this.move, true); document.addEventListener('pointerout', this.out, true);
  }
  private set(next: boolean) {
    this.inside = next; clearTimeout(this.leave);
    if (next) { if (!this.value) { this.value = true; this.changed(); } }
    else if (this.value) this.leave = setTimeout(() => { if (!this.inside) { this.value = false; this.changed(); } }, 120);
  }
  private move = (event: Event) => {
    const target = event.target instanceof Element ? event.target : null, host = this.host();
    const box = host?.getBoundingClientRect();
    this.set(!!host && !!target && host.contains(target) && !!box?.width && !!box.height && this.accepts(target) && (this.allowTextInput || !target.closest('input,textarea,select,[contenteditable=true]')));
  };
  private out = (event: Event) => { const related = (event as PointerEvent).relatedTarget; if (!(related instanceof Node) || !this.host()?.contains(related)) this.set(false); };
  hovered() { return this.value; }
  containsPointer() { return this.inside; }
  dispose() { clearTimeout(this.leave); this.document.removeEventListener('pointermove', this.move, true); this.document.removeEventListener('pointerover', this.move, true); this.document.removeEventListener('pointerout', this.out, true); }
}
