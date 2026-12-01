import type { APIRequestContext, APIResponse } from '@playwright/test';
import { env } from '@config/env';

type Headers = { [key: string]: string };

export abstract class BaseController {
  constructor(private readonly request: APIRequestContext) {}

  protected get(...[url, options]: Parameters<APIRequestContext['get']>): Promise<APIResponse> {
    return this.request.get(url, this.withOrigin(options));
  }

  protected post(...[url, options]: Parameters<APIRequestContext['post']>): Promise<APIResponse> {
    return this.request.post(url, this.withOrigin(options));
  }

  protected put(...[url, options]: Parameters<APIRequestContext['put']>): Promise<APIResponse> {
    return this.request.put(url, this.withOrigin(options));
  }

  protected patch(...[url, options]: Parameters<APIRequestContext['patch']>): Promise<APIResponse> {
    return this.request.patch(url, this.withOrigin(options));
  }

  protected delete(
    ...[url, options]: Parameters<APIRequestContext['delete']>
  ): Promise<APIResponse> {
    return this.request.delete(url, this.withOrigin(options));
  }

  private withOrigin<T extends { headers?: Headers }>(options?: T): T {
    return { ...(options as T), headers: { Origin: env.APP_URL, ...options?.headers } };
  }
}
