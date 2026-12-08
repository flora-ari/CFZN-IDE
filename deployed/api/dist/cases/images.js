"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateCover = validateCover;
const schema_1 = require("./schema");
/** Import-time decoding only. Sharp is a CLI/dev dependency; API startup never loads it. */
async function validateCover(bytes) {
    if (bytes.length === 0 || bytes.length > schema_1.MAX_COVER_BYTES)
        throw new Error('Cover exceeds the allowed size.');
    const { default: sharp } = await import('sharp');
    const image = sharp(bytes, { failOn: 'warning', limitInputPixels: 16 * 1024 ** 2, animated: true });
    const metadata = await image.metadata();
    const formats = {
        png: { extension: 'png', contentType: 'image/png' }, jpeg: { extension: 'jpg', contentType: 'image/jpeg' },
        webp: { extension: 'webp', contentType: 'image/webp' },
    };
    const result = formats[metadata.format ?? ''];
    if (!result || (metadata.pages ?? 1) !== 1)
        throw new Error('Cover must be a single PNG, JPEG or WebP image.');
    // Force full pixel decode, not just a signature/metadata check. Preserve the original bytes.
    await image.raw().toBuffer();
    return result;
}
