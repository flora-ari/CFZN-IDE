/** One automatic attempt per unchanged anchor/content, with bounded frequency. */
export class CompletionScheduler {
  private timer?: ReturnType<typeof setTimeout>;
  private attempted = '';
  private current = '';
  private lastStarted = -Infinity;
  private action: () => void;
  constructor(action: () => void) { this.action = action; }
  schedule(key: string, eligible: boolean, policy: 'normal' | 'pending' = 'normal') {
    clearTimeout(this.timer); this.current = key;
    if (!eligible || key === this.attempted) return;
    const interval = policy === 'pending' ? 3200 : 750;
    this.timer = setTimeout(() => { if (this.current !== key) return; this.attempted = key; this.lastStarted = Date.now(); this.action(); }, Math.max(150, this.lastStarted + interval - Date.now()));
  }
  dismiss(key: string) { this.attempted = key; clearTimeout(this.timer); }
  reset() { this.attempted = ''; clearTimeout(this.timer); }
  cancel() { clearTimeout(this.timer); }
  dispose() { this.cancel(); }
}
