import { expect } from '@playwright/test';
import { step } from '@utils/step';
import { BasePage } from '../BasePage';

export class DashboardPage extends BasePage {
  protected get url() {
    return '/dashboard';
  }

  private readonly heading = this.page.getByRole('heading', { name: 'Моє навчання', level: 1 });
  private readonly greeting = this.page.getByText(/^Вітаємо, /);

  @step()
  async expectGreeting(userName: string): Promise<void> {
    await this.expectOpened();
    await expect(this.heading).toBeVisible();
    await expect(this.greeting).toContainText(`Вітаємо, ${userName}.`);
  }
}
