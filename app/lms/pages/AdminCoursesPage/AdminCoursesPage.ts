import { BasePage } from '../BasePage';
import { AdminCoursesPageLocators } from './AdminCoursesPageLocators';

export class AdminCoursesPage extends BasePage {
  readonly url = '/admin/courses';

  readonly locators = new AdminCoursesPageLocators(this.page.getByRole('main'));
}
