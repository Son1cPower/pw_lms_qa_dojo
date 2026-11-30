import { expect, type Page } from '@playwright/test';
import { step } from '@utils/step';

export abstract class BasePage {
  protected abstract get url(): string;

  constructor(protected readonly page: Page) {}

  @step()
  async open(): Promise<void> {
    await this.page.goto(this.url);
  }

  @step()
  async expectOpened(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(`${this.url}$`));
  }
}
