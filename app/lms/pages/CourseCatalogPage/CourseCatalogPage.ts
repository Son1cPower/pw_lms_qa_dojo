import { step } from '@utils/step';
import { BasePage } from '../BasePage';
import { CourseCatalogPageLocators } from './CourseCatalogPageLocators';

export class CourseCatalogPage extends BasePage {
  readonly url = '/courses';

  readonly locators = new CourseCatalogPageLocators(this.page.getByRole('main'));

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
