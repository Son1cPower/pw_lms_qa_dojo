import Ajv from 'ajv';
import spec from './swagger.json';

type Method = 'get' | 'post' | 'put' | 'delete';
type Definition = keyof typeof spec.definitions;

const SPEC_ID = 'swagger.json';

const ajv = new Ajv({
  strict: false,
  allErrors: true,
  formats: { int32: true, int64: true, 'date-time': true },
});
ajv.addSchema(spec, SPEC_ID);

function pointer(...segments: string[]): string {
  return segments
    .map((s) => encodeURIComponent(s.replaceAll('~', '~0').replaceAll('/', '~1')))
    .join('/');
}

export function definitionSchema(name: Definition): string {
  return `${SPEC_ID}#/${pointer('definitions', name)}`;
}

export function responseSchema(method: Method, path: string, status: number): string {
  const operation = (spec.paths as Record<string, Record<string, unknown>>)[path]?.[method] as
    { responses: Record<string, { schema?: unknown }> } | undefined;
  if (!operation?.responses[status]?.schema) {
    throw new Error(
      `swagger.json has no response schema for ${method.toUpperCase()} ${path} ${status}`,
    );
  }
  return `${SPEC_ID}#/${pointer('paths', path, method, 'responses', String(status), 'schema')}`;
}

export function schemaErrors(schemaRef: string, data: unknown): string | null {
  const validate = ajv.getSchema(schemaRef);
  if (!validate) throw new Error(`Unknown schema ${schemaRef}`);
  return validate(data) ? null : ajv.errorsText(validate.errors, { separator: '\n' });
}
