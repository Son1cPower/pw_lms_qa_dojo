import { test, expect } from '@fixtures';
import { buildStudentData } from '@data/users';
import { invalidSignUpApiCases } from '@data/signUp';

test.describe('API sign up validation', () => {
  for (const testCase of invalidSignUpApiCases) {
    test(
      `[${testCase.id}] sign up with ${testCase.name} is rejected with 400`,
      { tag: ['@api', '@auth'] },
      async ({ api }) => {
        await test.step(`Sign up with ${testCase.name} returns 400 and the ${testCase.field} error`, async () => {
          const response = await api.auth.signUp({ ...buildStudentData(), ...testCase.overrides });
          expect(response.status()).toBe(400);
          expect(await response.json()).toEqual({ error: testCase.error });
        });
      },
    );
  }
});

test.describe('API sign up duplicate', () => {
  test(
    '[API-0006] sign up with an already registered email is rejected with 409',
    { tag: ['@api', '@auth'] },
    async ({ api, newStudent }) => {
      await test.step('Sign up again with the same email returns 409', async () => {
        const response = await api.auth.signUp({ ...buildStudentData(), email: newStudent.email });
        expect(response.status()).toBe(409);
        expect(await response.json()).toEqual({ error: 'Цей email уже зареєстровано' });
      });
    },
  );
});
