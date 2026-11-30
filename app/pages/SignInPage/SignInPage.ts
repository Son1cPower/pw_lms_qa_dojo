import { expect } from '@playwright/test';
import type { Credentials } from '@data/users';
import { step } from '@utils/step';
import { BasePage } from '../BasePage';

export class SignInPage extends BasePage {
  protected get url() {
    return '/sign-in';
  }

  private readonly emailInput = this.page.getByLabel('Email', { exact: true });
  private readonly passwordInput = this.page.getByLabel('Пароль', { exact: true });
  private readonly submitButton = this.page.getByRole('button', { name: 'Увійти', exact: true });
  private readonly errorAlert = this.page.getByRole('main').getByRole('alert');

  @step()
  async signIn({ email, password }: Credentials): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  @step()
  async expectError(message: string): Promise<void> {
    await expect(this.errorAlert).toHaveText(message);
  }
}
