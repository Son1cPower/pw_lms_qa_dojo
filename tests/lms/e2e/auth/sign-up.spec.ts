import { test, expect } from '@fixtures';
import { buildStudentData } from '@data/users';
import { invalidSignUpFormCases } from '@data/signUp';

test.describe('Sign up', () => {
  test(
    '[E2E-0004] guest signs up and lands on the dashboard',
    { tag: ['@e2e', '@auth', '@smoke'] },
    async ({ app, userIdsToDelete }) => {
      const student = buildStudentData();

      await test.step('Open the sign-up page', async () => {
        await app.signUpPage.open();
        await expect(app.signUpPage.locators.heading).toBeVisible();
      });

      await test.step('Submit the form: the API answers 201 with the new student', async () => {
        const response = await app.signUpPage.signUp(student);
        expect(response.status()).toBe(201);
        const body = (await response.json()) as { user: { id: string } };
        userIdsToDelete.push(body.user.id);
        expect(body.user).toMatchObject({
          name: student.name,
          email: student.email,
          role: 'STUDENT',
        });
      });

      await test.step('Dashboard greets the new student', async () => {
        await expect(app.dashboardPage.currentPage).toHaveURL(app.dashboardPage.url);
        await expect(app.dashboardPage.locators.greeting).toContainText(
          `Вітаємо, ${student.name}.`,
        );
        await expect(app.dashboardPage.header.locators.userName).toHaveText(student.name);
      });
    },
  );
});

test.describe('Sign-up form validation', () => {
  for (const testCase of invalidSignUpFormCases) {
    test(
      `[${testCase.id}] form is not sent with ${testCase.name}`,
      { tag: ['@e2e', '@auth'] },
      async ({ app }) => {
        await test.step('Open the sign-up page', async () => {
          await app.signUpPage.open();
        });

        await test.step(`Fill the form with ${testCase.name} and submit`, async () => {
          await app.signUpPage.fillForm({ ...buildStudentData(), ...testCase.overrides });
          await app.signUpPage.submit();
        });

        await test.step(`Browser marks the ${testCase.field} field invalid and stays on the page`, async () => {
          await expect(app.signUpPage.locators.invalidInput).toHaveCount(1);
          await expect(app.signUpPage.locators.invalidInput).toHaveAttribute(
            'name',
            testCase.field,
          );
          await expect(app.signUpPage.currentPage).toHaveURL(app.signUpPage.url);
        });
      },
    );
  }
});
