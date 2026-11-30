import { test as base } from '@playwright/test';
import { Application } from '@app';
import { Api } from '@api';

type AppFixtures = {
  app: Application;
  api: Api;
};

export const test = base.extend<AppFixtures>({
  app: async ({ page }, use) => {
    await use(new Application(page));
  },
  api: async ({ request }, use) => {
    await use(new Api(request));
  },
});
