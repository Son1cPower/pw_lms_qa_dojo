import { test, expect } from '@fixtures';
import { adminOnlyRequestCases } from '@data/adminOnlyRequests';

test.describe('API admin-only requests from a student', () => {
  test.use({ userToLogin: 'newStudent' });

  for (const testCase of adminOnlyRequestCases) {
    test(
      `[${testCase.id}] student cannot ${testCase.name} and gets 403`,
      { tag: ['@api', '@roles'] },
      async ({ api, newCourse, newStudent }) => {
        await test.step(`Request to ${testCase.name} returns 403`, async () => {
          const response = await testCase.send(api, { course: newCourse, student: newStudent });
          expect(response.status()).toBe(403);
          expect(await response.json()).toEqual({ error: 'Потрібні права адміністратора' });
        });
      },
    );
  }
});
