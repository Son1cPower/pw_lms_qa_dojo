import type { Api } from '@controllers';
import { AuthService } from './AuthService';
import { UsersService } from './UsersService';

export class Services {
  readonly auth: AuthService;
  readonly users: UsersService;

  constructor(api: Api) {
    this.auth = new AuthService(api);
    this.users = new UsersService(api);
  }
}

export { AuthService, UsersService };
