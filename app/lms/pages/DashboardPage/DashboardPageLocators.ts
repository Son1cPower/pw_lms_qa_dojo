import { BaseLocator } from '../BaseLocator';

export class DashboardPageLocators extends BaseLocator {
  readonly heading = this.baseLocator.getByRole('heading', { name: 'Моє навчання', level: 1 });
  readonly greeting = this.baseLocator.getByText(/^Вітаємо, /);
  readonly noCoursesMessage = this.baseLocator.getByText('Ви ще не записані на курси.');

  courseTitle(title: string) {
    return this.baseLocator.getByRole('heading', { name: title, level: 2 });
  }
}
