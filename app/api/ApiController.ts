import type { APIRequestContext, APIResponse } from '@playwright/test';
import { env } from '@config/env';

export abstract class ApiController {
  constructor(protected readonly request: APIRequestContext) {}

  protected post(url: string, data?: unknown): Promise<APIResponse> {
    return this.request.post(url, { data, headers: { Origin: env.APP_URL } });
  }
}
