import type { Response } from '@playwright/test';
import type { User } from '@data/users';
import { step } from '@utils/step';
import { BasePage } from '../BasePage';
import { SignUpPageLocators } from './SignUpPageLocators';

export class SignUpPage extends BasePage {
  readonly url = '/sign-up';

  readonly locators = new SignUpPageLocators(this.page.getByRole('main'));

  @step()
  async fillForm({ name, email, password }: User) {
    await this.locators.nameInput.fill(name);
    await this.locators.emailInput.fill(email);
    await this.locators.passwordInput.fill(password);
  }

  @step()
  async submit() {
    await this.locators.submitButton.click();
  }

  @step()
  async signUp(user: User): Promise<Response> {
    await this.fillForm(user);
    const response = this.page.waitForResponse(
      (r) => r.url().endsWith('/api/auth/sign-up') && r.request().method() === 'POST',
    );
    await this.submit();
    return response;
  }
}
