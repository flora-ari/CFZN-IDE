import { Controller, Get, Head, Inject, Param, Post, Query, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';
import { MINDPLUS_ASSETS, MindplusAssets, assetError } from './store';

function noQuery(query: Record<string, unknown>) {
  if (Object.keys(query).length) throw assetError(400, 'VALIDATION_ERROR', 'Resource requests do not accept query parameters.');
}
function rangeFor(value: string | undefined, size: number): [number, number] | undefined {
  if (value === undefined) return;
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match || (!match[1] && !match[2])) throw assetError(416, 'MINDPLUS_ASSET_RANGE', 'Use one satisfiable byte range.');
  const a = match[1] ? Number(match[1]) : undefined, b = match[2] ? Number(match[2]) : undefined;
  if ((a !== undefined && !Number.isSafeInteger(a)) || (b !== undefined && !Number.isSafeInteger(b))) throw assetError(416, 'MINDPLUS_ASSET_RANGE', 'The byte range is invalid.');
  const start = a ?? Math.max(0, size - b!), end = a === undefined ? size - 1 : Math.min(b ?? size - 1, size - 1);
  if (start >= size || end < start || (a === undefined && b === 0)) throw assetError(416, 'MINDPLUS_ASSET_RANGE', 'The byte range is not satisfiable.');
  return [start, end];
}

@Controller('mindplus-assets')
export class MindplusAssetsController {
  constructor(@Inject(MINDPLUS_ASSETS) private readonly assets: MindplusAssets) {}

  @Get('objects/:sha256/status')
  async status(@Param('sha256') sha: string, @Query() query: Record<string, unknown>, @Res() response: Response) {
    response.set('Cache-Control', 'no-store'); noQuery(query);
    return response.json(await this.assets.status(sha));
  }
  @Post('objects/:sha256/prepare')
  async prepare(@Param('sha256') sha: string, @Query() query: Record<string, unknown>, @Req() request: Request, @Res() response: Response) {
    response.set('Cache-Control', 'no-store'); noQuery(query);
    if (request.get('content-type')?.split(';', 1)[0].trim().toLowerCase() !== 'application/json') throw assetError(415, 'UNSUPPORTED_MEDIA_TYPE', 'Use an empty JSON object.');
    if (!response.locals.mindplusAssetJsonBytes || !request.body || typeof request.body !== 'object' || Array.isArray(request.body) || Object.keys(request.body).length) throw assetError(400, 'VALIDATION_ERROR', 'Use exactly an empty JSON object.');
    const result = await this.assets.prepare(sha);
    return response.status(result.ready ? 200 : 202).json(result.status);
  }
  @Head('content/:sha256/:fileName')
  async head(@Param('sha256') sha: string, @Param('fileName') name: string, @Query() query: Record<string, unknown>, @Req() request: Request, @Res() response: Response) {
    return this.send(sha, name, query, request, response);
  }
  @Get('content/:sha256/:fileName')
  async content(@Param('sha256') sha: string, @Param('fileName') name: string, @Query() query: Record<string, unknown>, @Req() request: Request, @Res() response: Response) {
    return this.send(sha, name, query, request, response);
  }
  private async send(sha: string, name: string, query: Record<string, unknown>, request: Request, response: Response) {
    response.set({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }); noQuery(query);
    const asset = await this.assets.content(sha, name), etag = `"${sha}"`;
    const notModified = request.get('if-none-match')?.split(',').some(s => s.trim() === '*' || s.trim().replace(/^W\//, '') === etag);
    if (notModified) return response.set({ ETag: etag, 'Cache-Control': 'public, max-age=31536000, immutable' }).status(304).end();
    let range: [number, number] | undefined;
    try { range = rangeFor(!request.get('if-range') || request.get('if-range') === etag ? request.get('range') : undefined, asset.sizeBytes); }
    catch (e) { response.set('Content-Range', `bytes */${asset.sizeBytes}`); throw e; }
    const [start, end] = range ?? [0, asset.sizeBytes - 1];
    // Open before committing immutable headers so a late cache change remains a no-store error.
    const source = !asset.bytes && request.method !== 'HEAD' ? await asset.open(start, end) as Readable : undefined;
    response.set({
      'Cache-Control': 'public, max-age=31536000, immutable', ETag: etag, 'Accept-Ranges': 'bytes',
      'Content-Type': asset.bytes ? 'application/json; charset=utf-8' : 'application/octet-stream',
      'Content-Length': String(end - start + 1),
    });
    if (range) response.set('Content-Range', `bytes ${start}-${end}/${asset.sizeBytes}`);
    response.status(range ? 206 : 200);
    if (request.method === 'HEAD') return response.end();
    if (asset.bytes) return response.end(asset.bytes.subarray(start, end + 1));
    if (response.destroyed) { source!.destroy(); return; }
    try { await pipeline(source!, response); } catch { response.destroy(); } finally { source!.destroy(); }
  }
}
