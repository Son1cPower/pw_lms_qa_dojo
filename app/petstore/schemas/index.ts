import Ajv from 'ajv';
import spec from './openapi.json';
import type { components, paths } from './openapi';

export type Pet = components['schemas']['Pet'];

type Method = 'get' | 'post' | 'put' | 'delete';
type Path = keyof paths;
type ComponentName = keyof components['schemas'];
type Operation = {
  responses: Record<string, { content?: Record<string, { schema?: unknown }> }>;
};

const SPEC_ID = 'openapi.json';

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

export function componentSchema(name: ComponentName): string {
  return `${SPEC_ID}#/${pointer('components', 'schemas', name)}`;
}

export function responseSchema(
  method: Method,
  path: Path,
  status: number,
  contentType = 'application/json',
): string {
  const paths = spec.paths as Record<string, Record<string, Operation | undefined>>;
  const operation = paths[path]?.[method];
  if (!operation?.responses[status]?.content?.[contentType]?.schema) {
    throw new Error(
      `openapi.json has no ${contentType} schema for ${method.toUpperCase()} ${path} ${status}`,
    );
  }
  return `${SPEC_ID}#/${pointer('paths', path, method, 'responses', String(status), 'content', contentType, 'schema')}`;
}

export function schemaErrors(schemaRef: string, data: unknown): string | null {
  const validate = ajv.getSchema(schemaRef);
  if (!validate) throw new Error(`Unknown schema ${schemaRef}`);
  return validate(data) ? null : ajv.errorsText(validate.errors, { separator: '\n' });
}
