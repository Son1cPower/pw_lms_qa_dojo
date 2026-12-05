import type { APIResponse } from '@playwright/test';
import type { Credentials, User } from '@data/users';
import { BaseController } from './BaseController';

export class AuthController extends BaseController {
  signIn({ email, password }: Credentials): Promise<APIResponse> {
    return this.post('/api/auth/sign-in', { data: { email, password } });
  }

  signUp({ name, email, password }: User): Promise<APIResponse> {
    return this.post('/api/auth/sign-up', { data: { name, email, password } });
  }

  signOut(): Promise<APIResponse> {
    return this.post('/api/auth/sign-out');
  }
}
