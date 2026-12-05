import { expect } from '@playwright/test';
import type { Api } from '@controllers';
import { step } from '@utils/step';

export class UsersService {
  constructor(private readonly api: Api) {}

  @step()
  async delete(userId: string) {
    const response = await this.api.users.delete(userId);
    await expect(response, `API delete user ${userId}`).toBeOK();
  }
}
