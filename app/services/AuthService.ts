import { expect } from '@playwright/test';
import type { Api } from '@controllers';
import type { Credentials, User } from '@data/users';
import { step } from '@utils/step';

export class AuthService {
  constructor(private readonly api: Api) {}

  @step()
  async signIn(user: Credentials) {
    const response = await this.api.auth.signIn(user);
    await expect(response, `API sign-in as ${user.email}`).toBeOK();
  }

  @step()
  async signUp(user: User): Promise<User> {
    let response = await this.api.auth.signUp(user);
    await expect
      .poll(
        async () => {
          if (response.status() === 429) response = await this.api.auth.signUp(user);
          return response.status();
        },
        { message: `API sign-up as ${user.email} is throttled`, timeout: 15_000 },
      )
      .not.toBe(429);
    await expect(response, `API sign-up as ${user.email}`).toBeOK();
    return user;
  }
}
