import { expect } from '@playwright/test';
import type { Credentials, User } from '@data/users';
import { step } from '@utils/step';
import { ApiController } from './ApiController';

export class AuthController extends ApiController {
  @step()
  async signIn({ email, password }: Credentials): Promise<void> {
    const response = await this.post('/api/auth/sign-in', { email, password });
    await expect(response, `API sign-in as ${email}`).toBeOK();
  }

  @step()
  async signUp({ name, email, password }: User): Promise<void> {
    const send = () => this.post('/api/auth/sign-up', { name, email, password });
    let response = await send();
    await expect
      .poll(
        async () => {
          if (response.status() === 429) response = await send();
          return response.status();
        },
        { message: `API sign-up as ${email} is throttled`, timeout: 15_000 },
      )
      .not.toBe(429);
    await expect(response, `API sign-up as ${email}`).toBeOK();
  }
}
