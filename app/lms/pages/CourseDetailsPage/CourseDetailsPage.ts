import { step } from '@utils/step';
import { BasePage } from '../BasePage';
import { CourseDetailsPageLocators } from './CourseDetailsPageLocators';

export class CourseDetailsPage extends BasePage {
  readonly url = '/courses/';

  readonly locators = new CourseDetailsPageLocators(this.page.getByRole('main'));

  urlOf(courseId: string) {
    return `${this.url}${courseId}`;
  }

  @step()
  async openCourse(courseId: string) {
    await this.page.goto(this.urlOf(courseId));
  }

  @step()
  async enroll() {
    await this.locators.enrollButton.click();
  }
}
