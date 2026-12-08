import { installFocusHandoff } from './focus-handoff.ts';
export function nativePopupOpen(document: Document): boolean {
  const nodes = document.querySelectorAll('.blocklyWidgetDiv,.blocklyDropDownDiv,.blocklyContextMenu,.suggest-widget.visible,.parameter-hints-widget.visible,.monaco-menu-container,dialog[open],[aria-modal="true"],.drawer:not([hidden])');
  return [...nodes].some(element => { const box = element.getBoundingClientRect(), style = document.defaultView!.getComputedStyle(element); return box.width > 0 && box.height > 0 && style.display !== 'none' && style.visibility !== 'hidden'; });
}
export function installCompletionKeys(document: Document, options: {
  owns(target: EventTarget | null): boolean; pointerTarget(target: EventTarget | null): boolean; editorInput(target: EventTarget | null): boolean;
  ready(): boolean; prepareAccept(handoff: boolean): boolean; accept(): void; dismiss(): void; activity(): void;
}) {
  let composing = false, compositionOwner: EventTarget | null = null;
  const handoff = installFocusHandoff(document, options);
  const start = (event: Event) => { if (!event.isTrusted) return; composing = true; compositionOwner = event.target; options.activity(); };
  const clearComposition = () => { composing = false; compositionOwner = null; };
  const end = (event: Event) => { if (compositionOwner && event.target !== compositionOwner) return; clearComposition(); options.activity(); };
  const blur = (event: Event) => { if (event.target === compositionOwner || handoff.windows.includes(event.target as Window)) clearComposition(); };
  const visibility = () => { if (handoff.windows.some(surface => surface.document.hidden)) clearComposition(); };
  const key = (event: KeyboardEvent) => {
    if (!event.isTrusted || event.defaultPrevented || !handoff.pageFocused() || composing || event.isComposing || event.keyCode === 229 || handoff.windows.some(surface => nativePopupOpen(surface.document))) return;
    if (event.key === 'Escape') { if (options.owns(event.target) || handoff.allowed() && options.ready()) options.dismiss(); return; }
    if (event.key !== 'Tab' || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey || event.repeat || !handoff.pointerInside() || !options.ready()) return;
    if (!handoff.prepare(() => options.prepareAccept(handoff.allowed()))) return;
    event.preventDefault(); event.stopImmediatePropagation(); options.accept();
  };
  let attached = false, disposed = false;
  const attach = () => { if (attached || disposed) return; attached = true; handoff.resume(); for (const surface of handoff.windows) { surface.addEventListener('compositionstart', start, true); surface.addEventListener('compositionend', end, true); surface.addEventListener('keydown', key as EventListener, true); surface.addEventListener('blur', blur, true); surface.document.addEventListener?.('visibilitychange', visibility); } };
  const detach = () => { attached = false; clearComposition(); handoff.pause(); for (const surface of handoff.windows) { surface.removeEventListener('compositionstart', start, true); surface.removeEventListener('compositionend', end, true); surface.removeEventListener('keydown', key as EventListener, true); surface.removeEventListener('blur', blur, true); surface.document.removeEventListener?.('visibilitychange', visibility); } };
  document.defaultView!.addEventListener('pagehide', detach); document.defaultView!.addEventListener('pageshow', attach); attach();
  return { composing: () => composing, dispose() { disposed = true; detach(); handoff.dispose(); document.defaultView!.removeEventListener('pagehide', detach); document.defaultView!.removeEventListener('pageshow', attach); } };
}
