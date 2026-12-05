import { expect } from '@playwright/test';
import type { Api } from '@controllers';
import type { Credentials, RegisteredUser, User } from '@data/users';
import { retryOn429 } from '@utils/retryOn429';
import { step } from '@utils/step';

export class AuthService {
  constructor(private readonly api: Api) {}

  @step()
  async signIn(user: Credentials) {
    const title = `API sign-in as ${user.email}`;
    const response = await retryOn429(() => this.api.auth.signIn(user), title);
    await expect(response, title).toBeOK();
  }

  @step()
  async signUp(user: User): Promise<RegisteredUser> {
    const title = `API sign-up as ${user.email}`;
    const response = await retryOn429(() => this.api.auth.signUp(user), title);
    await expect(response, title).toBeOK();
    const body = (await response.json()) as { user: { id: string } };
    return { ...user, id: body.user.id };
  }
}
