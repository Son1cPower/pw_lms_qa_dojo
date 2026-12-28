import { test, expect } from '@fixtures';
import { users } from '@data/users';

const confirmMessage = 'Видалити курс і всі його дані?';

test.describe('Delete a course', () => {
  test.use({ userToLogin: users.admin });

  test(
    '[E2E-0012] admin cancels course deletion in the confirm dialog',
    { tag: ['@e2e', '@admin'] },
    async ({ app, newCourse }) => {
      await test.step('Open the course in course management', async () => {
        await app.adminCourseEditPage.openCourse(newCourse.id);
        await expect(app.adminCourseEditPage.locators.heading).toHaveText(newCourse.title);
      });

      await test.step('Click "Delete course" and cancel the dialog', async () => {
        const message = await app.adminCourseEditPage.deleteCourse('dismiss');
        expect(message).toBe(confirmMessage);
      });

      await test.step('Course page stays open and the course is still listed', async () => {
        await expect(app.adminCourseEditPage.currentPage).toHaveURL(
          app.adminCourseEditPage.urlOf(newCourse.id),
        );
        await app.adminCoursesPage.open();
        await expect(app.adminCoursesPage.locators.courseLink(newCourse.title)).toBeVisible();
      });
    },
  );

  test(
    '[E2E-0013] admin confirms course deletion in the confirm dialog',
    { tag: ['@e2e', '@admin'] },
    async ({ app, newCourse }) => {
      await test.step('Open the course in course management', async () => {
        await app.adminCourseEditPage.openCourse(newCourse.id);
        await expect(app.adminCourseEditPage.locators.heading).toHaveText(newCourse.title);
      });

      await test.step('Click "Delete course" and accept the dialog', async () => {
        const message = await app.adminCourseEditPage.deleteCourse('accept');
        expect(message).toBe(confirmMessage);
      });

      await test.step('Course management opens without the course', async () => {
        await expect(app.adminCoursesPage.currentPage).toHaveURL(app.adminCoursesPage.url);
        await expect(app.adminCoursesPage.locators.heading).toBeVisible();
        await expect(app.adminCoursesPage.locators.courseLink(newCourse.title)).toBeHidden();
      });
    },
  );
});
