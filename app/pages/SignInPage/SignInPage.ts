import type { Credentials } from '@data/users';
import { step } from '@utils/step';
import { BasePage } from '../BasePage';
import { SignInPageLocators } from './SignInPageLocators';

export class SignInPage extends BasePage {
  readonly url = '/sign-in';

  readonly locators = new SignInPageLocators(this.page.getByRole('main'));

  @step()
  async signIn({ email, password }: Credentials) {
    await this.locators.emailInput.fill(email);
    await this.locators.passwordInput.fill(password);
    await this.locators.submitButton.click();
  }
}
