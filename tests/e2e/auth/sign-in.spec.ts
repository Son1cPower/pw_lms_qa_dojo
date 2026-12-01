import { test, expect } from '@fixtures';
import { users } from '@data/users';

test.describe('Sign in', () => {
  test(
    '[E2E-0001] student signs in with valid credentials',
    { tag: ['@e2e', '@auth', '@smoke'] },
    async ({ app }) => {
      await test.step('Open the sign-in page', async () => {
        await app.signInPage.open();
      });

      await test.step('Submit valid student credentials', async () => {
        await app.signInPage.signIn(users.student);
      });

      await test.step('Dashboard greets the student', async () => {
        await expect(app.dashboardPage.currentPage).toHaveURL(app.dashboardPage.url);
        await expect(app.dashboardPage.locators.heading).toBeVisible();
        await expect(app.dashboardPage.locators.greeting).toContainText(
          `Вітаємо, ${users.student.name}.`,
        );
      });
    },
  );
});

test.describe('Session from API login', () => {
  test.use({ userToLogin: users.student });

  test(
    '[E2E-0002] signed-in student opens the dashboard directly',
    { tag: ['@e2e', '@auth'] },
    async ({ app }) => {
      await test.step('Open the dashboard', async () => {
        await app.dashboardPage.open();
      });

      await test.step('Dashboard greets the student', async () => {
        await expect(app.dashboardPage.currentPage).toHaveURL(app.dashboardPage.url);
        await expect(app.dashboardPage.locators.heading).toBeVisible();
        await expect(app.dashboardPage.locators.greeting).toContainText(
          `Вітаємо, ${users.student.name}.`,
        );
      });
    },
  );
});

test.describe('Session from API sign-up', () => {
  test.use({ userToLogin: 'newStudent' });

  test(
    '[E2E-0003] new registered student opens the dashboard directly',
    { tag: ['@e2e', '@auth'] },
    async ({ app, newStudent }) => {
      await test.step('Open the dashboard', async () => {
        await app.dashboardPage.open();
      });

      await test.step('Dashboard greets the new student', async () => {
        await expect(app.dashboardPage.currentPage).toHaveURL(app.dashboardPage.url);
        await expect(app.dashboardPage.locators.heading).toBeVisible();
        await expect(app.dashboardPage.locators.greeting).toContainText(
          `Вітаємо, ${newStudent.name}.`,
        );
      });
    },
  );
});
