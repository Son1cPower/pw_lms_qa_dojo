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
        await app.coursesPage.open();
        await app.coursesPage.search(newCourse.title);
        await expect(app.coursesPage.locators.courseCards).toHaveCount(1);
      });

      await test.step('Open the course page', async () => {
        await app.coursesPage.openCourse(newCourse.title);
        await expect(app.coursePage.currentPage).toHaveURL(app.coursePage.urlOf(newCourse.id));
        await expect(app.coursePage.locators.heading).toHaveText(newCourse.title);
      });

      await test.step('Enroll in the course', async () => {
        await app.coursePage.enroll();
        await expect(app.coursePage.locators.enrolledMessage).toBeVisible();
        await expect(app.coursePage.locators.enrollButton).toBeHidden();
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
        await app.coursePage.openCourse(newCourse.id);
        await expect(app.coursePage.locators.heading).toHaveText(newCourse.title);
      });

      await test.step('Sign-in link is shown instead of the enroll button', async () => {
        await expect(app.coursePage.locators.signInToLearnLink).toBeVisible();
        await expect(app.coursePage.locators.enrollButton).toBeHidden();
      });
    },
  );
});
