import type { Api } from '@controllers';
import { AuthService } from './AuthService';
import { CoursesService } from './CoursesService';
import { UsersService } from './UsersService';

export class Services {
  readonly auth: AuthService;
  readonly courses: CoursesService;
  readonly users: UsersService;

  constructor(api: Api) {
    this.auth = new AuthService(api);
    this.courses = new CoursesService(api);
    this.users = new UsersService(api);
  }
}

export { AuthService, CoursesService, UsersService };
