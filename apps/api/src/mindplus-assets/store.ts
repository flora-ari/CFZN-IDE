import { createHash, randomUUID } from 'node:crypto';
import { constants } from 'node:fs';
import { lstat, mkdir, open, readFile, readdir, realpath, rename, statfs, unlink, writeFile, type FileHandle } from 'node:fs/promises';
import { isAbsolute, join, parse, resolve } from 'node:path';
import { ApiError } from '../common/api-error';

export const MINDPLUS_ASSETS = Symbol('MINDPLUS_ASSETS');
export interface Archive {
  sha256: string; sizeBytes: number; sourceUrls: string[]; fileNames: string[];
}
export interface Supply {
  archives: Archive[];
  indexes: { sha256: string; sizeBytes: number; fileName: string; bytes: Buffer }[];
}
export interface AssetState {
  sha256: string; state: 'missing' | 'queued' | 'downloading' | 'ready' | 'failed';
  sizeBytes: number; receivedBytes: number; error: null | { code: string; message: string };
}
export interface AssetOptions {
  directory?: string;
  supply?: Supply;
  transport?: typeof fetch;
  /** Test-only bounded clocks/budgets. Production defaults are the frozen v1 limits. */
  limits?: Partial<{ capacity: number; free: number; totalMs: number; idleMs: number }>;
  freeBytes?: (directory: string) => Promise<number>;
}
interface Entry { archive: Archive; status: AssetState; fingerprint?: string; checked?: Promise<boolean>; queuedAt?: number }
export const assetError = (status: number, code: string, message: string) => new ApiError(status, code, message);
const failure = (code: string, message: string) => assetError(503, code, message);
const fingerprint = (s: Awaited<ReturnType<typeof lstat>>) => `${s.dev}:${s.ino}:${s.size}:${s.mtimeMs}:${s.ctimeMs}`;
const isMissing = (e: unknown) => (e as NodeJS.ErrnoException)?.code === 'ENOENT';

/** Only plain ancestors are accepted, including when the configured root does not yet exist. */
async function plainDirectory(directory: string, create: boolean): Promise<void> {
  const absolute = resolve(directory), root = parse(absolute).root;
  let current = root;
  for (const part of absolute.slice(root.length).split(/[\\/]/).filter(Boolean)) {
    current = join(current, part);
    let info;
    try { info = await lstat(current); }
    catch (e) {
      if (!isMissing(e) || !create) throw e;
      try { await mkdir(current); } catch (e) { if ((e as NodeJS.ErrnoException).code !== 'EEXIST') throw e; }
      info = await lstat(current);
    }
    if (info.isSymbolicLink() || !info.isDirectory()) throw failure('MINDPLUS_ASSET_PATH', 'The cache requires plain directories.');
    // Windows junctions are symbolic links in lstat. realpath additionally rejects aliases.
    if ((await realpath(current)).toLowerCase() !== resolve(current).toLowerCase()) throw failure('MINDPLUS_ASSET_PATH', 'The cache path contains an alias.');
  }
}

export class MindplusAssets {
  readonly supply: Supply;
  private readonly entries = new Map<string, Entry>();
  private readonly indexes = new Map<string, Supply['indexes'][number]>();
  private readonly directory?: string;
  private readonly transport: typeof fetch;
  private readonly limits: { capacity: number; free: number; totalMs: number; idleMs: number };
  private readonly queue: Entry[] = [];
  private active = 0;
  private reserved = 0;
  private gate: Promise<unknown> = Promise.resolve();
  private readonly freeBytes: (directory: string) => Promise<number>;
  private packageError = false;
  private readonly activeParts = new Set<string>();
  constructor(options: AssetOptions = {}) {
    // This package is shipped with the API. No runtime research/QA source is consulted.
    const packageDirectory = process.env.IDE_MINDPLUS_SUPPLY_PACKAGE_DIR || resolve(__dirname, '../../../../packages/mindplus-web-supply');
    if (!isAbsolute(packageDirectory)) throw Error('IDE_MINDPLUS_SUPPLY_PACKAGE_DIR must be absolute.');
    if (options.supply) this.supply = options.supply;
    else {
      try { this.supply = (require(join(packageDirectory, 'index.cjs')) as { loadSupply(): Supply }).loadSupply(); }
      catch { this.packageError = true; this.supply = { archives: [], indexes: [] }; }
    }
    this.directory = options.directory || process.env.IDE_MINDPLUS_ASSET_DIR || undefined;
    if (this.directory && !isAbsolute(this.directory)) throw Error('IDE_MINDPLUS_ASSET_DIR must be absolute.');
    this.transport = options.transport ?? fetch;
    this.limits = { capacity: 20 * 1024 ** 3, free: 2 * 1024 ** 3, totalMs: 6 * 60 * 60 * 1000, idleMs: 5 * 60 * 1000, ...options.limits };
    this.freeBytes = options.freeBytes ?? (async p => { const s = await statfs(p); return s.bavail * s.bsize; });
    for (const archive of this.supply.archives) {
      if (!/^[a-f0-9]{64}$/.test(archive.sha256) || !Number.isSafeInteger(archive.sizeBytes) || archive.sizeBytes <= 0 || archive.sizeBytes > 1024 ** 3 || this.entries.has(archive.sha256)) throw Error('Invalid fixed archive identity.');
      for (const url of archive.sourceUrls) {
        const u = new URL(url);
        if (u.origin !== 'https://resource.mindplus.top' || u.username || u.password || u.hash) throw Error('Invalid fixed archive source.');
      }
      if (!archive.sourceUrls.length || !archive.fileNames.length || archive.fileNames.some(n => !n || /[\\/\p{Cc}]/u.test(n) || n === '.' || n === '..')) throw Error('Invalid fixed archive name.');
      this.entries.set(archive.sha256, { archive, status: { sha256: archive.sha256, state: 'missing', sizeBytes: archive.sizeBytes, receivedBytes: 0, error: null } });
    }
    for (const index of this.supply.indexes) {
      if (createHash('sha256').update(index.bytes).digest('hex') !== index.sha256 || index.bytes.length !== index.sizeBytes || this.entries.has(index.sha256) || this.indexes.has(index.sha256)) throw Error('Invalid static index identity.');
      this.indexes.set(index.sha256, index);
    }
  }
  private entry(sha256: string): Entry {
    if (this.packageError) throw failure('MINDPLUS_ASSET_UNAVAILABLE', 'The fixed resource supply package is unavailable.');
    const entry = this.entries.get(sha256);
    if (!entry) throw assetError(404, 'MINDPLUS_ASSET_NOT_FOUND', 'Unknown fixed archive.');
    return entry;
  }
  private copy(entry: Entry) { return { ...entry.status, error: entry.status.error && { ...entry.status.error } }; }
  private file(entry: Entry) { return join(this.directory!, 'objects', entry.archive.sha256); }
  private async directories(create = false) {
    if (!this.directory) throw failure('MINDPLUS_ASSET_UNAVAILABLE', 'The persistent resource cache is not configured.');
    await plainDirectory(this.directory, create);
    await plainDirectory(join(this.directory, 'objects'), create);
    await plainDirectory(join(this.directory, 'parts'), create);
  }
  private async verify(entry: Entry): Promise<boolean> {
    if (!this.directory) return false;
    if (entry.checked) return entry.checked;
    entry.checked = (async () => {
      let handle: FileHandle | undefined;
      try {
        await this.directories();
        const file = this.file(entry), before = await lstat(file);
        if (!before.isFile() || before.isSymbolicLink() || before.nlink !== 1 || before.size !== entry.archive.sizeBytes) return false;
        if (entry.fingerprint === fingerprint(before)) return true;
        handle = await open(file, constants.O_RDONLY | (constants.O_NOFOLLOW || 0));
        const opened = await handle.stat();
        if (fingerprint(opened) !== fingerprint(before)) return false;
        const hash = createHash('sha256');
        for await (const chunk of handle.createReadStream({ autoClose: false })) hash.update(chunk);
        const after = await lstat(file);
        if (fingerprint(after) !== fingerprint(before) || hash.digest('hex') !== entry.archive.sha256) return false;
        entry.fingerprint = fingerprint(after);
        return true;
      } catch (e) { if (isMissing(e)) return false; throw e; }
      finally { await handle?.close(); }
    })();
    try { return await entry.checked; } finally { entry.checked = undefined; }
  }
  async status(sha256: string): Promise<AssetState> {
    const entry = this.entry(sha256);
    if (entry.status.state === 'queued' || entry.status.state === 'downloading') return this.copy(entry);
    if (await this.verify(entry)) entry.status = { ...entry.status, state: 'ready', receivedBytes: entry.archive.sizeBytes, error: null };
    else if (entry.status.state === 'ready') {
      entry.fingerprint = undefined;
      entry.status = { ...entry.status, state: 'missing', receivedBytes: 0, error: null };
    }
    return this.copy(entry);
  }
  private serial<T>(action: () => Promise<T>): Promise<T> {
    const result = this.gate.then(action, action);
    this.gate = result.catch(() => undefined);
    return result;
  }
  async prepare(sha256: string): Promise<{ ready: boolean; status: AssetState }> {
    const entry = this.entry(sha256);
    return this.serial(async () => {
      const status = await this.status(sha256);
      if (status.state === 'ready') return { ready: true, status };
      if (status.state === 'queued' || status.state === 'downloading') return { ready: false, status };
      await this.directories(true);
      entry.queuedAt = Date.now();
      entry.status = { ...entry.status, state: 'queued', receivedBytes: 0, error: null };
      this.queue.push(entry);
      // Do not hold the admission gate while starting the task's capacity reservation.
      setImmediate(() => this.pump());
      return { ready: false, status: this.copy(entry) };
    });
  }
  private pump() {
    while (this.active < 2 && this.queue.length) {
      const entry = this.queue.shift()!;
      this.active++;
      void this.download(entry).finally(() => { this.active--; this.pump(); });
    }
  }
  private async reserve(entry: Entry) {
    await this.serial(async () => {
      await this.directories();
      let used = 0;
      for (const name of await readdir(join(this.directory!, 'objects'))) {
        if (!/^[a-f0-9]{64}$/.test(name) || !this.entries.has(name)) throw failure('MINDPLUS_ASSET_PATH', 'Unexpected object in the owned cache.');
        const s = await lstat(join(this.directory!, 'objects', name));
        if (s.isSymbolicLink() || !s.isFile() || s.nlink !== 1) throw failure('MINDPLUS_ASSET_PATH', 'The cache contains a non-plain object.');
        used += s.size;
      }
      // Only these private, reconstructible, owned parts may be removed. No startup replay.
      const prefix = `${entry.archive.sha256}.`;
      for (const name of await readdir(join(this.directory!, 'parts'))) {
        if (!name.startsWith(prefix) || !/^[a-f0-9]{64}\.[a-f0-9-]{36}\.part$/.test(name) || this.activeParts.has(name)) continue;
        const p = join(this.directory!, 'parts', name), info = await lstat(p);
        if (!info.isFile() || info.isSymbolicLink() || info.nlink !== 1) throw failure('MINDPLUS_ASSET_PATH', 'A private part is not a plain file.');
        // A matching filename alone does not authorize removing a stale file.
        try {
          const owner = await lstat(p + '.owner.json');
          if (!owner.isFile() || owner.isSymbolicLink() || owner.nlink !== 1 || owner.size > 512) continue;
          const record = JSON.parse(await readFile(p + '.owner.json', 'utf8'));
          if (record.schemaVersion !== 1 || record.part !== name || record.sha256 !== entry.archive.sha256) continue;
          await unlink(p); await unlink(p + '.owner.json');
        } catch (e) { if (!isMissing(e)) throw e; }
      }
      // Orphaned private bytes from a prior instance still consume the finite cache budget.
      for (const name of await readdir(join(this.directory!, 'parts'))) {
        const s = await lstat(join(this.directory!, 'parts', name));
        if (!s.isFile() || s.isSymbolicLink() || s.nlink !== 1) throw failure('MINDPLUS_ASSET_PATH', 'The private cache contains a non-plain file.');
        if (!this.activeParts.has(name)) used += s.size;
      }
      const free = await this.freeBytes(this.directory!);
      if (used + this.reserved + entry.archive.sizeBytes > this.limits.capacity || free - this.reserved - entry.archive.sizeBytes < this.limits.free) throw failure('MINDPLUS_ASSET_CAPACITY', 'The resource cache has insufficient capacity.');
      this.reserved += entry.archive.sizeBytes;
    });
  }
  private async download(entry: Entry): Promise<void> {
    let held = false, part: string | undefined, partName: string | undefined, handle: FileHandle | undefined;
    const controller = new AbortController();
    let totalTimer: NodeJS.Timeout | undefined, idleTimer: NodeJS.Timeout | undefined;
    let rejectAbort!: (reason: unknown) => void;
    const aborted = new Promise<never>((_, reject) => { rejectAbort = reject; });
    // Prevent an unhandled rejection if an abort happens between two awaited operations.
    void aborted.catch(() => undefined);
    const abort = (code: string, message: string) => { const error = failure(code, message); controller.abort(error); rejectAbort(error); };
    const wait = <T>(promise: Promise<T>) => Promise.race([promise, aborted]);
    try {
      const remaining = this.limits.totalMs - (Date.now() - entry.queuedAt!);
      if (remaining <= 0) throw failure('MINDPLUS_ASSET_TIMEOUT', 'The resource task exceeded its total deadline.');
      totalTimer = setTimeout(() => abort('MINDPLUS_ASSET_TIMEOUT', 'The resource task exceeded its total deadline.'), remaining);
      await this.reserve(entry); held = true;
      entry.status.state = 'downloading';
      partName = `${entry.archive.sha256}.${randomUUID()}.part`;
      part = join(this.directory!, 'parts', partName);
      this.activeParts.add(partName);
      await writeFile(part + '.owner.json', JSON.stringify({ schemaVersion: 1, part: partName, sha256: entry.archive.sha256 }), { flag: 'wx', mode: 0o600 });
      handle = await open(part, 'wx', 0o600);
      const progress = () => {
        if (idleTimer) clearTimeout(idleTimer);
        idleTimer = setTimeout(() => abort('MINDPLUS_ASSET_STALLED', 'The resource source made no byte progress.'), this.limits.idleMs);
      };
      progress();
      // Fixed source only. Redirects never turn the server into an origin proxy.
      const response = await wait(this.transport(entry.archive.sourceUrls[0], { redirect: 'error', signal: controller.signal, headers: { 'Accept-Encoding': 'identity' } }));
      if (response.status !== 200 || !response.body || (response.url && response.url !== entry.archive.sourceUrls[0])) throw failure('MINDPLUS_ASSET_SOURCE', 'The fixed resource source did not return its exact body.');
      const length = response.headers.get('content-length');
      if (length !== null && (!/^\d+$/.test(length) || Number(length) !== entry.archive.sizeBytes)) throw failure('MINDPLUS_ASSET_SIZE', 'The source size differs from the fixed resource.');
      const reader = response.body.getReader();
      const hash = createHash('sha256');
      try {
        while (true) {
          const { done, value } = await wait(reader.read());
          if (done) break;
          if (!value.byteLength) continue;
          entry.status.receivedBytes += value.byteLength;
          progress();
          if (entry.status.receivedBytes > entry.archive.sizeBytes) throw failure('MINDPLUS_ASSET_SIZE', 'The resource body exceeds its fixed size.');
          let offset = 0;
          while (offset < value.byteLength) {
            const written = await handle.write(value, offset, value.byteLength - offset);
            if (!written.bytesWritten) throw failure('MINDPLUS_ASSET_IO', 'The cache write made no progress.');
            offset += written.bytesWritten;
          }
          hash.update(value);
        }
      } finally { void reader.cancel().catch(() => undefined); }
      if (entry.status.receivedBytes !== entry.archive.sizeBytes) throw failure('MINDPLUS_ASSET_SIZE', 'The resource body was truncated.');
      if (hash.digest('hex') !== entry.archive.sha256) throw failure('MINDPLUS_ASSET_SHA256', 'The resource body failed its fixed SHA-256.');
      if (controller.signal.aborted) throw controller.signal.reason;
      await handle.sync(); await handle.close(); handle = undefined;
      await this.directories();
      // Reject any late non-plain target. Atomic rename is on the same persistent volume.
      try { const s = await lstat(this.file(entry)); if (!s.isFile() || s.isSymbolicLink() || s.nlink !== 1) throw failure('MINDPLUS_ASSET_PATH', 'The destination is not a plain object.'); }
      catch (e) { if (!isMissing(e)) throw e; }
      if (controller.signal.aborted) throw controller.signal.reason;
      await rename(part, this.file(entry));
      await unlink(part + '.owner.json'); part = undefined;
      entry.fingerprint = undefined;
      if (!await this.verify(entry)) throw failure('MINDPLUS_ASSET_SHA256', 'The published cache object failed verification.');
      entry.status = { ...entry.status, state: 'ready', receivedBytes: entry.archive.sizeBytes, error: null };
    } catch (e) {
      const body = e instanceof ApiError ? e.getResponse() as { error: { code: string; message: string } } : undefined;
      entry.status = { ...entry.status, state: 'failed', error: body?.error ?? { code: 'MINDPLUS_ASSET_DOWNLOAD', message: 'The fixed resource could not be cached.' } };
    } finally {
      controller.abort();
      if (totalTimer) clearTimeout(totalTimer); if (idleTimer) clearTimeout(idleTimer);
      await handle?.close().catch(() => undefined);
      if (part) {
        try { await this.directories(); const s = await lstat(part); if (s.isFile() && !s.isSymbolicLink() && s.nlink === 1) await unlink(part); await unlink(part + '.owner.json'); } catch { /* Private orphan remains non-ready; next explicit task checks it. */ }
      }
      if (partName) this.activeParts.delete(partName);
      if (held) await this.serial(async () => { this.reserved -= entry.archive.sizeBytes; });
    }
  }
  async content(sha256: string, fileName: string): Promise<{ sizeBytes: number; bytes?: Buffer; open: (start: number, end: number) => Promise<NodeJS.ReadableStream> }> {
    const index = this.indexes.get(sha256);
    if (index) {
      if (index.fileName !== fileName) throw assetError(404, 'MINDPLUS_ASSET_NOT_FOUND', 'Unknown fixed resource name.');
      return { sizeBytes: index.sizeBytes, bytes: index.bytes, open: async () => { throw Error('Static content does not open files.'); } };
    }
    const entry = this.entry(sha256);
    if (!entry.archive.fileNames.includes(fileName)) throw assetError(404, 'MINDPLUS_ASSET_NOT_FOUND', 'Unknown fixed resource name.');
    if ((await this.status(sha256)).state !== 'ready') throw assetError(409, 'MINDPLUS_ASSET_NOT_READY', 'Explicitly prepare this fixed resource first.');
    return { sizeBytes: entry.archive.sizeBytes, open: async (start, end) => {
      await this.directories();
      const s = await lstat(this.file(entry));
      if (!s.isFile() || s.isSymbolicLink() || fingerprint(s) !== entry.fingerprint) throw failure('MINDPLUS_ASSET_CHANGED', 'The cached resource changed before sending.');
      const handle = await open(this.file(entry), constants.O_RDONLY | (constants.O_NOFOLLOW || 0));
      if (fingerprint(await handle.stat()) !== entry.fingerprint) { await handle.close(); throw failure('MINDPLUS_ASSET_CHANGED', 'The cached resource changed before opening.'); }
      return handle.createReadStream({ start, end, autoClose: true });
    } };
  }
}
