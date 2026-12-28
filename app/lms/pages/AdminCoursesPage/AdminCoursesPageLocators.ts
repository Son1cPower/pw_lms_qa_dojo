import { BaseLocator } from '../BaseLocator';

export class AdminCoursesPageLocators extends BaseLocator {
  readonly heading = this.baseLocator.getByRole('heading', { name: 'Керування курсами', level: 1 });
  readonly allCoursesHeading = this.baseLocator.getByRole('heading', {
    name: 'Усі курси',
    level: 2,
  });

  courseLink(title: string) {
    return this.baseLocator.getByRole('link', { name: title, exact: true });
  }
}
