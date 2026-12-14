import type { APIRequestContext } from '@playwright/test';
import { AuthController } from './AuthController';
import { CoursesController } from './CoursesController';
import { UsersController } from './UsersController';

export class Api {
  readonly auth: AuthController;
  readonly courses: CoursesController;
  readonly users: UsersController;

  constructor(request: APIRequestContext) {
    this.auth = new AuthController(request);
    this.courses = new CoursesController(request);
    this.users = new UsersController(request);
  }
}

export { AuthController, CoursesController, UsersController };
