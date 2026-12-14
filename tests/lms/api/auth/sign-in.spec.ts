import { test, expect } from '@fixtures';

test.describe('API sign in', () => {
  test(
    '[API-0001] registered student signs in with valid credentials',
    { tag: ['@api', '@auth'] },
    async ({ api, newStudent }) => {
      await test.step('Sign in returns 200', async () => {
        const response = await api.auth.signIn(newStudent);
        expect(response.status()).toBe(200);
      });
    },
  );

  test(
    '[API-0002] sign in with a wrong password is rejected',
    { tag: ['@api', '@auth'] },
    async ({ api, newStudent }) => {
      await test.step('Sign in with a wrong password returns 401', async () => {
        const response = await api.auth.signIn({ ...newStudent, password: 'Wrong-password-1' });
        expect(response.status()).toBe(401);
      });
    },
  );
});
