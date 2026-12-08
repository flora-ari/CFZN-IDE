/** One runner plus one replaceable waiting item; no response or identity policy. */
export class LatestRequestQueue<T extends object> {
  private current?: T;
  private waiting?: T;
  private disposed = false;
  private run: (item: T) => Promise<void>;
  private discard: (item: T) => void;
  constructor(run: (item: T) => Promise<void>, discard: (item: T) => void) { this.run = run; this.discard = discard; }
  get active() { return this.current; }
  enqueue(item: T) {
    if (this.disposed) { this.discard(item); return; }
    this.clear(); this.waiting = item; this.pump();
  }
  cancelWaiting(matches: (item: T) => boolean) { if (this.waiting && matches(this.waiting)) this.clear(); }
  clear() { const item = this.waiting; this.waiting = undefined; if (item) this.discard(item); }
  private pump() {
    if (this.disposed || this.current || !this.waiting) return;
    const item = this.waiting; this.waiting = undefined; this.current = item;
    const finish = () => { this.current = undefined; this.pump(); };
    // The owner handles domain errors. Either outcome must release the runner.
    void Promise.resolve().then(() => this.run(item)).then(finish, finish);
  }
  dispose() { this.disposed = true; this.clear(); }
}
