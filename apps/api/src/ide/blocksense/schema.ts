// Small validator for this repository's closed JSON Schemas (no remote refs/codegen).
// It intentionally implements only the keywords present in contracts/*.schema.json.
export type Schema = { [key: string]: any };
export function matchesSchema(value: unknown, schema: Schema): boolean {
  if (schema.const !== undefined && value !== schema.const) return false;
  if (schema.enum && !schema.enum.includes(value)) return false;
  if (schema.oneOf && schema.oneOf.filter((item: Schema) => matchesSchema(value, item)).length !== 1) return false;
  if (schema.anyOf && !schema.anyOf.some((item: Schema) => matchesSchema(value, item))) return false;
  switch (schema.type) {
    case 'null': return value === null;
    case 'boolean': return typeof value === 'boolean';
    case 'integer': return Number.isSafeInteger(value) && (value as number) >= schema.minimum && (value as number) <= schema.maximum;
    case 'string': {
      if (typeof value !== 'string' || /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/u.test(value)) return false;
      const length = [...value].length;
      return (schema.minLength === undefined || length >= schema.minLength) &&
        (schema.maxLength === undefined || length <= schema.maxLength) &&
        (!schema.pattern || new RegExp(schema.pattern).test(value));
    }
    case 'array': return Array.isArray(value) && value.length <= schema.maxItems && value.every(item => matchesSchema(item, schema.items));
    case 'object': {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
      const record = value as Record<string, unknown>, properties = schema.properties ?? {};
      return (schema.required ?? []).every((key: string) => Object.hasOwn(record, key)) &&
        Object.keys(record).every(key => Object.hasOwn(properties, key) && matchesSchema(record[key], properties[key]));
    }
    default: return true;
  }
}
export function canonicalJson(value: unknown): string {
  if (Array.isArray(value)) return '[' + value.map(canonicalJson).join(',') + ']';
  if (value && typeof value === 'object') return '{' + Object.keys(value).sort().map(key =>
    JSON.stringify(key) + ':' + canonicalJson((value as Record<string, unknown>)[key])).join(',') + '}';
  return JSON.stringify(value);
}
