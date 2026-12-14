import type { Page } from '@playwright/test';
import { Api } from '@controllers';
import { Services } from '@services';
import { CoursePage } from './pages/CoursePage/CoursePage';
import { CoursesPage } from './pages/CoursesPage/CoursesPage';
import { DashboardPage } from './pages/DashboardPage/DashboardPage';
import { SignInPage } from './pages/SignInPage/SignInPage';
import { SignUpPage } from './pages/SignUpPage/SignUpPage';

export class Application {
  readonly api: Api;
  readonly services: Services;
  readonly signInPage: SignInPage;
  readonly signUpPage: SignUpPage;
  readonly dashboardPage: DashboardPage;
  readonly coursesPage: CoursesPage;
  readonly coursePage: CoursePage;

  constructor(page: Page) {
    // page.request shares cookies with the browser, so API calls act as the signed-in user.
    this.api = new Api(page.request);
    this.services = new Services(this.api);
    this.signInPage = new SignInPage(page);
    this.signUpPage = new SignUpPage(page);
    this.dashboardPage = new DashboardPage(page);
    this.coursesPage = new CoursesPage(page);
    this.coursePage = new CoursePage(page);
  }
}
