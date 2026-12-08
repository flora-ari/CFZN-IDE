import { INLINE_IDLE_DELAY_MS } from '../../../contracts/inline-v3.ts';
/** One timer per actually-painted interactive offer; cancellation never rearms it. */
export class IdleUpgradePolicy {
  private key = ''; private timer?: ReturnType<typeof setTimeout>;
  arm(key: string, eligible: () => boolean, upgrade: () => void) {
    if (this.key === key) return;
    this.cancel(); this.key = key;
    this.timer = setTimeout(() => { this.timer = undefined; if (eligible()) upgrade(); }, INLINE_IDLE_DELAY_MS);
  }
  cancel() { clearTimeout(this.timer); this.timer = undefined; }
  dispose() { this.cancel(); }
}
