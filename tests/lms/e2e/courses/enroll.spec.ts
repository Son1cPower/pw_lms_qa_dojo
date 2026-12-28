import { test, expect } from '@fixtures';

test.describe('Course enrollment', () => {
  test.use({ userToLogin: 'newStudent' });

  test(
    '[E2E-0008] student finds a course in the catalog and enrolls',
    { tag: ['@e2e', '@courses', '@smoke'] },
    async ({ app, newCourse }) => {
      await test.step('Dashboard has no courses yet', async () => {
        await app.dashboardPage.open();
        await expect(app.dashboardPage.locators.noCoursesMessage).toBeVisible();
      });

      await test.step('Find the course in the catalog by its title', async () => {
        await app.courseCatalogPage.open();
        await app.courseCatalogPage.search(newCourse.title);
        await expect(app.courseCatalogPage.locators.courseCards).toHaveCount(1);
      });

      await test.step('Open the course page', async () => {
        await app.courseCatalogPage.openCourse(newCourse.title);
        await expect(app.courseDetailsPage.currentPage).toHaveURL(
          app.courseDetailsPage.urlOf(newCourse.id),
        );
        await expect(app.courseDetailsPage.locators.heading).toHaveText(newCourse.title);
      });

      await test.step('Enroll in the course', async () => {
        await app.courseDetailsPage.enroll();
        await expect(app.courseDetailsPage.locators.enrolledMessage).toBeVisible();
        await expect(app.courseDetailsPage.locators.enrollButton).toBeHidden();
      });

      await test.step('Dashboard lists the course', async () => {
        await app.dashboardPage.open();
        await expect(app.dashboardPage.locators.courseTitle(newCourse.title)).toBeVisible();
      });
    },
  );
});

test.describe('Course page for a guest', () => {
  test(
    '[E2E-0009] guest is asked to sign in instead of enrolling',
    { tag: ['@e2e', '@courses'] },
    async ({ app, newCourse }) => {
      await test.step('Open the course page', async () => {
        await app.courseDetailsPage.openCourse(newCourse.id);
        await expect(app.courseDetailsPage.locators.heading).toHaveText(newCourse.title);
      });

      await test.step('Sign-in link is shown instead of the enroll button', async () => {
        await expect(app.courseDetailsPage.locators.signInToLearnLink).toBeVisible();
        await expect(app.courseDetailsPage.locators.enrollButton).toBeHidden();
      });
    },
  );
});
