import { test as base } from '@playwright/test';
import { Application } from '@app';
import { Api } from '@controllers';
import { Services } from '@services';

type AppFixtures = {
  app: Application;
  api: Api;
  services: Services;
};

export const test = base.extend<AppFixtures>({
  app: async ({ page }, use) => {
    await use(new Application(page));
  },
  api: async ({ request }, use) => {
    await use(new Api(request));
  },
  services: async ({ api }, use) => {
    await use(new Services(api));
  },
});
