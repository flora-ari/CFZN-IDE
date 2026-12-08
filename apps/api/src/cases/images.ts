import { MAX_COVER_BYTES } from './schema';

/** Import-time decoding only. Sharp is a CLI/dev dependency; API startup never loads it. */
export async function validateCover(bytes: Buffer): Promise<{ extension: string; contentType: string }> {
  if (bytes.length === 0 || bytes.length > MAX_COVER_BYTES) throw new Error('Cover exceeds the allowed size.');
  const { default: sharp } = await import('sharp');
  const image = sharp(bytes, { failOn: 'warning', limitInputPixels: 16 * 1024 ** 2, animated: true });
  const metadata = await image.metadata();
  const formats: Record<string, { extension: string; contentType: string }> = {
    png: { extension: 'png', contentType: 'image/png' }, jpeg: { extension: 'jpg', contentType: 'image/jpeg' },
    webp: { extension: 'webp', contentType: 'image/webp' },
  };
  const result = formats[metadata.format ?? ''];
  if (!result || (metadata.pages ?? 1) !== 1) throw new Error('Cover must be a single PNG, JPEG or WebP image.');
  // Force full pixel decode, not just a signature/metadata check. Preserve the original bytes.
  await image.raw().toBuffer();
  return result;
}
