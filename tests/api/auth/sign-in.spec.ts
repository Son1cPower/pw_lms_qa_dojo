import { test, expect } from '@fixtures';
import { buildStudentData } from '@data/users';

test.describe('API sign in', () => {
  test(
    '[API-0001] registered student signs in with valid credentials',
    { tag: ['@api', '@auth'] },
    async ({ api, services }) => {
      const student = await test.step('Register a student', async () => {
        return services.auth.signUp(buildStudentData());
      });

      await test.step('Sign in returns 200', async () => {
        const response = await api.auth.signIn(student);
        expect(response.status()).toBe(200);
      });
    },
  );

  test(
    '[API-0002] sign in with a wrong password is rejected',
    { tag: ['@api', '@auth'] },
    async ({ api, services }) => {
      const student = await test.step('Register a student', async () => {
        return services.auth.signUp(buildStudentData());
      });

      await test.step('Sign in with a wrong password returns 401', async () => {
        const response = await api.auth.signIn({ ...student, password: 'Wrong-password-1' });
        expect(response.status()).toBe(401);
      });
    },
  );
});
