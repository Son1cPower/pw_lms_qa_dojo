import { request, test as base } from '@playwright/test';
import { Api } from '@controllers';
import { env } from '@config/env';
import { buildStudentData, type Credentials, type User } from '@data/users';
import { AuthService } from '@services';
import { getStorageState } from '@utils/storageState';

type AuthFixtures = {
  userToLogin: Credentials | 'newStudent' | undefined;
  newStudent: User;
  registeredStudent: { current?: User };
};

async function registerStudent() {
  const student = buildStudentData();
  const api = await request.newContext({ baseURL: env.APP_URL });
  try {
    await new AuthService(new Api(api)).signUp(student);
    return { student, state: await api.storageState() };
  } finally {
    await api.dispose();
  }
}

export const test = base.extend<AuthFixtures>({
  userToLogin: [undefined, { option: true }],

  // eslint-disable-next-line no-empty-pattern
  registeredStudent: async ({}, use) => {
    await use({});
  },

  storageState: async ({ userToLogin, storageState, registeredStudent }, use) => {
    if (userToLogin === 'newStudent') {
      const { student, state } = await registerStudent();
      registeredStudent.current = student;
      await use(state);
    } else {
      await use(userToLogin ? await getStorageState(userToLogin) : storageState);
    }
  },

  newStudent: async ({ storageState: _, registeredStudent }, use) => {
    await use(registeredStudent.current ?? (await registerStudent()).student);
  },
});
