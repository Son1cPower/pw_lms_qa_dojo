import { BaseLocator } from '../BaseLocator';

export class SignUpPageLocators extends BaseLocator {
  readonly heading = this.baseLocator.getByRole('heading', { name: 'Створити обліковий запис' });
  readonly nameInput = this.baseLocator.getByLabel('Ім’я', { exact: true });
  readonly emailInput = this.baseLocator.getByLabel('Email', { exact: true });
  readonly passwordInput = this.baseLocator.getByLabel('Пароль', { exact: true });
  readonly submitButton = this.baseLocator.getByRole('button', { name: 'Зареєструватися' });
  readonly invalidInput = this.baseLocator.locator('input:invalid');
  readonly errorAlert = this.baseLocator.getByRole('alert');
}
