import { BaseLocator } from '../BaseLocator';

export class CourseDetailsPageLocators extends BaseLocator {
  readonly heading = this.baseLocator.getByRole('heading', { level: 1 });
  readonly enrollButton = this.baseLocator.getByRole('button', { name: 'Записатися на курс' });
  readonly enrolledMessage = this.baseLocator.getByText('Ви записані на курс.');
  readonly signInToLearnLink = this.baseLocator.getByRole('link', { name: 'Увійти для навчання' });
  readonly allCoursesLink = this.baseLocator.getByRole('link', { name: '← Усі курси' });
}
