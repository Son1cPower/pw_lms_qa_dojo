import { BaseLocator } from '../BaseLocator';

export class CourseCatalogPageLocators extends BaseLocator {
  readonly heading = this.baseLocator.getByRole('heading', { name: 'Курси', level: 1 });
  readonly searchInput = this.baseLocator.getByRole('searchbox', { name: 'Пошук' });
  readonly searchButton = this.baseLocator.getByRole('button', { name: 'Знайти' });
  readonly courseCards = this.baseLocator.getByRole('article');
  readonly emptyState = this.baseLocator.getByText('Курсів не знайдено. Спробуйте інший запит.');

  courseLink(title: string) {
    return this.baseLocator.getByRole('link', { name: title, exact: true });
  }
}
