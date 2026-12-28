import type { Page } from '@playwright/test';
import { Api } from '@controllers';
import { Services } from '@services';
import { AdminCourseEditPage } from './pages/AdminCourseEditPage/AdminCourseEditPage';
import { AdminCoursesPage } from './pages/AdminCoursesPage/AdminCoursesPage';
import { CourseCatalogPage } from './pages/CourseCatalogPage/CourseCatalogPage';
import { CourseDetailsPage } from './pages/CourseDetailsPage/CourseDetailsPage';
import { DashboardPage } from './pages/DashboardPage/DashboardPage';
import { SignInPage } from './pages/SignInPage/SignInPage';
import { SignUpPage } from './pages/SignUpPage/SignUpPage';

export class Application {
  readonly api: Api;
  readonly services: Services;
  readonly signInPage: SignInPage;
  readonly signUpPage: SignUpPage;
  readonly dashboardPage: DashboardPage;
  readonly courseCatalogPage: CourseCatalogPage;
  readonly courseDetailsPage: CourseDetailsPage;
  readonly adminCoursesPage: AdminCoursesPage;
  readonly adminCourseEditPage: AdminCourseEditPage;

  constructor(page: Page) {
    // page.request shares cookies with the browser, so API calls act as the signed-in user.
    this.api = new Api(page.request);
    this.services = new Services(this.api);
    this.signInPage = new SignInPage(page);
    this.signUpPage = new SignUpPage(page);
    this.dashboardPage = new DashboardPage(page);
    this.courseCatalogPage = new CourseCatalogPage(page);
    this.courseDetailsPage = new CourseDetailsPage(page);
    this.adminCoursesPage = new AdminCoursesPage(page);
    this.adminCourseEditPage = new AdminCourseEditPage(page);
  }
}
