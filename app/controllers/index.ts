import type { APIRequestContext } from '@playwright/test';
import { AuthController } from './AuthController';
import { UsersController } from './UsersController';

export class Api {
  readonly auth: AuthController;
  readonly users: UsersController;

  constructor(request: APIRequestContext) {
    this.auth = new AuthController(request);
    this.users = new UsersController(request);
  }
}

export { AuthController, UsersController };
