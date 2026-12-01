import { BasePage } from '../BasePage';
import { DashboardPageLocators } from './DashboardPageLocators';

export class DashboardPage extends BasePage {
  readonly url = '/dashboard';

  readonly locators = new DashboardPageLocators(this.page.getByRole('main'));
}
