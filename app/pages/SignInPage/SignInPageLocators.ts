import { BaseLocator } from '../BaseLocator';

export class SignInPageLocators extends BaseLocator {
  readonly emailInput = this.baseLocator.getByLabel('Email', { exact: true });
  readonly passwordInput = this.baseLocator.getByLabel('Пароль', { exact: true });
  readonly submitButton = this.baseLocator.getByRole('button', { name: 'Увійти', exact: true });
  readonly errorAlert = this.baseLocator.getByRole('alert');
}
