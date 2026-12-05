import { test, expect } from '@fixtures';

test.describe('Sign out', () => {
  test.use({ userToLogin: 'newStudent' });

  test(
    '[E2E-0003] student signs out from the header',
    { tag: ['@e2e', '@auth'] },
    async ({ app, newStudent }) => {
      await test.step('Open the dashboard', async () => {
        await app.dashboardPage.open();
        await expect(app.dashboardPage.header.locators.userName).toHaveText(newStudent.name);
      });

      await test.step('Sign out from the header', async () => {
        await app.dashboardPage.header.signOut();
      });

      await test.step('Sign-in page opens and the header shows guest links', async () => {
        await expect(app.signInPage.currentPage).toHaveURL(app.signInPage.url);
        await expect(app.signInPage.header.locators.signInLink).toBeVisible();
        await expect(app.signInPage.header.locators.signOutButton).toBeHidden();
      });

      await test.step('Dashboard is closed after sign out', async () => {
        await app.dashboardPage.open();
        await expect(app.signInPage.currentPage).not.toHaveURL(app.dashboardPage.url);
      });
    },
  );
});
