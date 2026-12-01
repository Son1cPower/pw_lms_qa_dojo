import type { Page } from '@playwright/test';

export abstract class BasePage {
  abstract readonly url: string;

  constructor(protected readonly page: Page) {}

  get currentPage(): Page {
    return this.page;
  }

  async open() {
    await this.page.goto(this.url);
  }
}
