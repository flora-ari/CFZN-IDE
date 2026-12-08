/** Suppress code-lock instructions at the view boundary, preserving real alerts. */
export function shouldShowNativeAlert(alertId: unknown): boolean {
  return alertId !== 'codeEditorIsLocked' && alertId !== 'codeEditorIsUnlocked';
}
