import type { APIRequestContext } from '@playwright/test';
import { AuthController } from './AuthController';

export class Api {
  readonly auth: AuthController;

  constructor(request: APIRequestContext) {
    this.auth = new AuthController(request);
  }
}

export { AuthController };
