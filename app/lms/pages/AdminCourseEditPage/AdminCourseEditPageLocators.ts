import { BaseLocator } from '../BaseLocator';

export class AdminCourseEditPageLocators extends BaseLocator {
  readonly heading = this.baseLocator.getByRole('heading', { level: 1 });
  readonly deleteSectionHeading = this.baseLocator.getByRole('heading', {
    name: 'Видалення курсу',
    level: 2,
  });
  readonly deleteCourseButton = this.baseLocator.getByRole('button', { name: 'Видалити курс' });
}
