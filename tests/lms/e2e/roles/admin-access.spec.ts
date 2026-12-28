import { test, expect } from '@fixtures';
import { users } from '@data/users';

test.describe('Admin area for a student', () => {
  test.use({ userToLogin: users.student });

  test(
    '[E2E-0010] student has no admin link and is sent back from the admin page',
    { tag: ['@e2e', '@roles'] },
    async ({ app }) => {
      await test.step('Header has no admin link', async () => {
        await app.dashboardPage.open();
        await expect(app.dashboardPage.header.locators.userName).toHaveText(users.student.name);
        await expect(app.dashboardPage.header.locators.adminLink).toBeHidden();
      });

      await test.step('Opening the admin page directly redirects to the dashboard', async () => {
        await app.adminCoursesPage.open();
        await expect(app.dashboardPage.currentPage).toHaveURL(app.dashboardPage.url);
        await expect(app.adminCoursesPage.locators.heading).toBeHidden();
      });
    },
  );
});

test.describe('Admin area for an admin', () => {
  test.use({ userToLogin: users.admin });

  test(
    '[E2E-0011] admin opens course management from the header',
    { tag: ['@e2e', '@roles'] },
    async ({ app }) => {
      await test.step('Header shows the admin link', async () => {
        await app.dashboardPage.open();
        await expect(app.dashboardPage.header.locators.adminLink).toBeVisible();
      });

      await test.step('Admin link opens course management', async () => {
        await app.dashboardPage.header.openAdmin();
        await expect(app.adminCoursesPage.currentPage).toHaveURL(app.adminCoursesPage.url);
        await expect(app.adminCoursesPage.locators.heading).toBeVisible();
        await expect(app.adminCoursesPage.locators.allCoursesHeading).toBeVisible();
      });
    },
  );
});
