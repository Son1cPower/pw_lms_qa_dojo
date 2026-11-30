import type { Page } from '@playwright/test';
import { Api } from '@api';
import { DashboardPage } from './pages/DashboardPage/DashboardPage';
import { SignInPage } from './pages/SignInPage/SignInPage';

export class Application {
  readonly api: Api;
  readonly signInPage: SignInPage;
  readonly dashboardPage: DashboardPage;

  constructor(page: Page) {
    this.api = new Api(page.request);
    this.signInPage = new SignInPage(page);
    this.dashboardPage = new DashboardPage(page);
  }
}
