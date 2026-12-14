import { test, expect } from '@fixtures';

test.describe('API course enrollment', () => {
  test.use({ userToLogin: 'newStudent' });

  test(
    '[API-0007] student enrolls in a published course, repeating it is harmless',
    { tag: ['@api', '@courses'] },
    async ({ api, newCourse }) => {
      await test.step('Enroll returns 200', async () => {
        const response = await api.courses.enroll(newCourse.id);
        expect(response.status()).toBe(200);
        expect(await response.json()).toEqual({ ok: true });
      });

      await test.step('Enrolling again also returns 200', async () => {
        const response = await api.courses.enroll(newCourse.id);
        expect(response.status()).toBe(200);
      });
    },
  );
});

test.describe('API course enrollment for a guest', () => {
  test(
    '[API-0008] guest cannot enroll and gets 401',
    { tag: ['@api', '@courses'] },
    async ({ api, newCourse }) => {
      await test.step('Enroll without a session returns 401', async () => {
        const response = await api.courses.enroll(newCourse.id);
        expect(response.status()).toBe(401);
        expect(await response.json()).toEqual({ error: 'Увійдіть до облікового запису' });
      });
    },
  );
});
