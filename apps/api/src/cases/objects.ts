import type { Readable } from 'node:stream';
import { Client } from 'minio';
import * as http from 'node:http';
import * as https from 'node:https';
import type { IdeConfig } from '../ide/config';

export interface CaseObjects {
  stat(key: string): Promise<{ sizeBytes: number; contentType?: string }>;
  get(key: string): Promise<Readable>;
}
export interface WritableCaseObjects extends CaseObjects {
  put(key: string, bytes: Buffer, contentType: string): Promise<void>;
}
export type CaseStorageConfig = Pick<IdeConfig, 'minioEndpoint' | 'minioBucket' | 'minioAccessKey' | 'minioSecretKey'>;

function restricted(key: string): void {
  if (!/^cases\/v1\/(?:projects\/[a-f0-9]{64}\.(?:sb3|ob)|covers\/[a-f0-9]{64}\.(?:png|jpg|webp)|catalogs\/[a-f0-9]{64}\.json)$/.test(key)) {
    throw new Error('Invalid case object key.');
  }
}
export class MinioCaseObjects implements WritableCaseObjects {
  private readonly client: Client;
  constructor(private readonly config: CaseStorageConfig) {
    const endpoint = new URL(config.minioEndpoint), useSSL = endpoint.protocol === 'https:';
    if (!['http:', 'https:'].includes(endpoint.protocol) || endpoint.username || endpoint.password || endpoint.pathname !== '/' || endpoint.search || endpoint.hash) {
      throw new Error('Invalid IDE_MINIO_ENDPOINT.');
    }
    const request = ((...args: Parameters<typeof http.request>) => {
      const pending = (useSSL ? https.request : http.request)(...args);
      const timer = setTimeout(() => pending.destroy(new Error('Case storage timed out.')), 15000);
      pending.once('response', () => clearTimeout(timer));
      pending.once('error', () => clearTimeout(timer));
      pending.once('close', () => clearTimeout(timer));
      return pending;
    }) as typeof http.request;
    this.client = new Client({ endPoint: endpoint.hostname.replace(/^\[|\]$/g, ''),
      port: endpoint.port ? Number(endpoint.port) : useSSL ? 443 : 80, useSSL,
      accessKey: config.minioAccessKey, secretKey: config.minioSecretKey, transport: { request },
      retryOptions: { disableRetry: true } });
  }
  async stat(key: string) {
    restricted(key);
    const stat = await this.client.statObject(this.config.minioBucket, key);
    return { sizeBytes: stat.size, contentType: stat.metaData?.['content-type'] as string | undefined };
  }
  async get(key: string): Promise<Readable> {
    restricted(key);
    return this.client.getObject(this.config.minioBucket, key);
  }
  async put(key: string, bytes: Buffer, contentType: string): Promise<void> {
    restricted(key);
    await this.client.putObject(this.config.minioBucket, key, bytes, bytes.length, { 'Content-Type': contentType });
  }
}

/** A late object stream must not survive a request that has already timed out. */
export function deadline<T>(operation: Promise<T>, ms = 15000): Promise<T> {
  return new Promise((resolve, reject) => {
    let expired = false;
    const timer = setTimeout(() => { expired = true; reject(new Error('Case storage timed out.')); }, ms);
    operation.then((value) => {
      clearTimeout(timer);
      if (expired) (value as { destroy?: () => void })?.destroy?.();
      else resolve(value);
    }, (error: unknown) => { clearTimeout(timer); reject(error); });
  });
}
export async function readLimited(stream: Readable, maximum: number, ms = 15000): Promise<Buffer> {
  const timer = setTimeout(() => stream.destroy(new Error('Case read timed out.')), ms);
  const chunks: Buffer[] = [];
  let size = 0;
  try {
    for await (const chunk of stream) {
      const bytes = Buffer.from(chunk);
      size += bytes.length;
      if (size > maximum) throw new Error('Case object exceeds size limit.');
      chunks.push(bytes);
    }
    return Buffer.concat(chunks);
  } finally { clearTimeout(timer); stream.destroy(); }
}
