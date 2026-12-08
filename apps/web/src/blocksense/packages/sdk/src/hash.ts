/** Canonical JSON used by the frozen Node/Python contract. */
export function canonicalJson(value: unknown): string {
  const sort = (item: unknown): unknown => {
    if (item === null || typeof item === 'boolean') return item;
    if (typeof item === 'number') {
      if (!Number.isSafeInteger(item)) throw new Error('Unsafe JSON number');
      return item;
    }
    if (typeof item === 'string') {
      if (/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/u.test(item)) throw new Error('Invalid Unicode');
      return item;
    }
    if (Array.isArray(item)) return item.map(sort);
    if (typeof item !== 'object' || Object.getPrototypeOf(item) !== Object.prototype) throw new Error('Invalid JSON value');
    return Object.fromEntries(Object.keys(item).sort().map(key => [key, sort((item as Record<string, unknown>)[key])]));
  };
  return JSON.stringify(sort(value));
}

export async function sha256(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
}
export const contextHash = (value: unknown) => sha256(canonicalJson(value));
