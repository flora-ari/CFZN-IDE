import { Controller, Get, Inject, Param, Query, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { createHash } from 'node:crypto';
import { Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { invalid } from '../common/api-error';
import { assetUnavailable, CASE_LIBRARY, CaseLibrary, versionInput } from './library';
import { deadline } from './objects';

function queryFields(query: Record<string, unknown>, fields: string[]) {
  if (Object.keys(query).some((key) => !fields.includes(key))) throw invalid('Unknown case query parameter.');
}
function headers(response: Response, etag: string, cache = 'no-store') {
  response.set({ 'Cache-Control': cache, ETag: '"' + etag + '"', 'X-Content-Type-Options': 'nosniff' });
}
function matches(request: Request, version: string): boolean {
  return request.get('if-none-match')?.split(',').some((s) => s.trim() === '*' || s.trim().replace(/^W\//, '') === '"' + version + '"') ?? false;
}
@Controller()
export class CasesController {
  constructor(@Inject(CASE_LIBRARY) private readonly library: CaseLibrary) {}

  @Get('cases')
  async catalog(@Query() query: Record<string, unknown>, @Req() request: Request, @Res() response: Response) {
    response.set('Cache-Control', 'no-store');
    queryFields(query, []);
    const catalog = await this.library.catalog();
    headers(response, catalog.version, 'no-cache');
    if (matches(request, catalog.version)) return response.status(304).end();
    return response.json(catalog);
  }
  @Get('explore/projects')
  async explore(@Query() query: Record<string, unknown>, @Res() response: Response) {
    response.set({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    queryFields(query, ['limit', 'offset', 'category', 'v']);
    return response.json(await this.library.explore(query));
  }
  @Get('cases/:id/cover')
  async cover(@Param('id') id: string, @Query() query: Record<string, unknown>, @Res() response: Response) {
    return this.resource(id, query, response);
  }
  @Get('cases/:id/variants/:variantId/project')
  async project(@Param('id') id: string, @Param('variantId') variantId: string,
    @Query() query: Record<string, unknown>, @Res() response: Response) {
    return this.resource(id, query, response, variantId);
  }
  private async resource(id: string, query: Record<string, unknown>, response: Response, variantId?: string) {
    response.set({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    queryFields(query, ['v']);
    const { asset, fileName } = await this.library.resource(id, versionInput(query.v)!, variantId);
    let source;
    try {
      const stat = await deadline(this.library.objects.stat(asset.key));
      if (stat.sizeBytes !== asset.sizeBytes) throw assetUnavailable();
      source = await deadline(this.library.objects.get(asset.key));
    } catch { throw assetUnavailable(); }
    if (response.destroyed) { source.destroy(); return; }
    headers(response, asset.sha256);
    response.set({ 'Content-Type': asset.contentType, 'Content-Length': String(asset.sizeBytes) });
    if (fileName) {
      // Extension and ASCII fallback follow the actual archive format, never a user path.
      const extension = asset.key.endsWith('.sb3') ? 'sb3' : 'ob';
      const name = fileName.replace(/\.[^.]*$/, '') + '.' + extension;
      const encoded = encodeURIComponent(name).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());
      response.set('Content-Disposition', `attachment; filename="case.${extension}"; filename*=UTF-8''${encoded}`);
    }
    let size = 0, last: Buffer | undefined;
    const hash = createHash('sha256');
    // Hold only the last stream chunk: a digest failure cannot complete Content-Length.
    const verify = new Transform({
      transform(chunk: Buffer, _encoding, done) {
        size += chunk.length;
        if (size > asset.sizeBytes) return done(assetUnavailable());
        hash.update(chunk);
        if (last) this.push(last);
        last = chunk;
        done();
      },
      flush(done) {
        if (size !== asset.sizeBytes || hash.digest('hex') !== asset.sha256) return done(assetUnavailable());
        if (last) this.push(last);
        done();
      },
    });
    const timer = setTimeout(() => source.destroy(assetUnavailable()), 15000);
    const activity = () => timer.refresh();
    source.on('data', activity);
    try { await pipeline(source, verify, response); }
    catch { response.destroy(); }
    finally { clearTimeout(timer); source.off('data', activity); source.destroy(); }
  }
}
