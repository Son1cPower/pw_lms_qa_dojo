import type { Api } from '@controllers';
import { AuthService } from './AuthService';

export class Services {
  readonly auth: AuthService;

  constructor(api: Api) {
    this.auth = new AuthService(api);
  }
}

export { AuthService };
