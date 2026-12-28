import type { Page } from '@playwright/test';
import { step } from '@utils/step';

export type ConfirmAnswer = 'accept' | 'dismiss';

export class ConfirmDialogComponent {
  constructor(private readonly page: Page) {}

  @step()
  async answer(answer: ConfirmAnswer, open: () => Promise<void>): Promise<string> {
    const dialogShown = this.page.waitForEvent('dialog');
    const opened = open();
    const dialog = await dialogShown;
    const message = dialog.message();
    await dialog[answer]();
    await opened;
    return message;
  }
}
