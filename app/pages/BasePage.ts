import type { Page } from '@playwright/test';
import { HeaderComponent } from '../components/HeaderComponent/HeaderComponent';

export abstract class BasePage {
  abstract readonly url: string;

  readonly header: HeaderComponent;

  constructor(protected readonly page: Page) {
    this.header = new HeaderComponent(page.getByRole('navigation', { name: 'Головна навігація' }));
  }

  get currentPage(): Page {
    return this.page;
  }

  async open() {
    await this.page.goto(this.url);
  }
}
