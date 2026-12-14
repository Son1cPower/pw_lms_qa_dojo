import { step } from '@utils/step';
import { BasePage } from '../BasePage';
import { CoursesPageLocators } from './CoursesPageLocators';

export class CoursesPage extends BasePage {
  readonly url = '/courses';

  readonly locators = new CoursesPageLocators(this.page.getByRole('main'));

  @step()
  async search(query: string) {
    await this.locators.searchInput.fill(query);
    await this.locators.searchButton.click();
  }

  @step()
  async openCourse(title: string) {
    await this.locators.courseLink(title).click();
  }
}
