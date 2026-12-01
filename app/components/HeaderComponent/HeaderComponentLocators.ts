import { BaseLocator } from '../../pages/BaseLocator';

export class HeaderComponentLocators extends BaseLocator {
  readonly coursesLink = this.baseLocator.getByRole('link', { name: 'Курси', exact: true });
  readonly dashboardLink = this.baseLocator.getByRole('link', { name: 'Моє навчання' });
  readonly adminLink = this.baseLocator.getByRole('link', { name: 'Керування курсами' });
  readonly userName = this.baseLocator.locator('.username');
  readonly signOutButton = this.baseLocator.getByRole('button', { name: 'Вийти' });
  readonly signInLink = this.baseLocator.getByRole('link', { name: 'Увійти' });
  readonly signUpLink = this.baseLocator.getByRole('link', { name: 'Зареєструватися' });
}
