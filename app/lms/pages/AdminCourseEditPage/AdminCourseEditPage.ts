import { step } from '@utils/step';
import {
  ConfirmDialogComponent,
  type ConfirmAnswer,
} from '../../components/ConfirmDialogComponent/ConfirmDialogComponent';
import { BasePage } from '../BasePage';
import { AdminCourseEditPageLocators } from './AdminCourseEditPageLocators';

export class AdminCourseEditPage extends BasePage {
  readonly url = '/admin/courses/';

  readonly locators = new AdminCourseEditPageLocators(this.page.getByRole('main'));

  readonly confirmDialog = new ConfirmDialogComponent(this.page);

  urlOf(courseId: string) {
    return `${this.url}${courseId}`;
  }

  @step()
  async openCourse(courseId: string) {
    await this.page.goto(this.urlOf(courseId));
  }

  @step()
  async deleteCourse(answer: ConfirmAnswer): Promise<string> {
    return this.confirmDialog.answer(answer, () => this.locators.deleteCourseButton.click());
  }
}
