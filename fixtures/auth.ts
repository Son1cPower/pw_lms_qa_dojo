import { request, test as base } from '@playwright/test';
import { Api } from '@controllers';
import { env } from '@config/env';
import { buildStudentData, users, type Credentials, type RegisteredUser } from '@data/users';
import { AuthService, Services } from '@services';
import { getStorageState } from '@utils/storageState';

type AuthFixtures = {
  userToLogin: Credentials | 'newStudent' | undefined;
  newStudent: RegisteredUser;
  studentToDelete: { current?: RegisteredUser };
};

type AdminFixtures = {
  adminServices: Services;
};

async function registerStudent() {
  const api = await request.newContext({ baseURL: env.APP_URL });
  try {
    const student = await new AuthService(new Api(api)).signUp(buildStudentData());
    return { student, state: await api.storageState() };
  } finally {
    await api.dispose();
  }
}

export const test = base.extend<AuthFixtures, AdminFixtures>({
  userToLogin: [undefined, { option: true }],

  adminServices: [
    // eslint-disable-next-line no-empty-pattern
    async ({}, use) => {
      const storageState = await getStorageState(users.admin);
      const api = await request.newContext({ baseURL: env.APP_URL, storageState });
      await use(new Services(new Api(api)));
      await api.dispose();
    },
    { scope: 'worker' },
  ],

  studentToDelete: async ({ adminServices }, use) => {
    const holder: { current?: RegisteredUser } = {};
    await use(holder);
    if (holder.current) await adminServices.users.delete(holder.current.id);
  },

  storageState: async ({ userToLogin, storageState, studentToDelete }, use) => {
    if (userToLogin === 'newStudent') {
      const { student, state } = await registerStudent();
      studentToDelete.current = student;
      await use(state);
    } else {
      await use(userToLogin ? await getStorageState(userToLogin) : storageState);
    }
  },

  newStudent: async ({ storageState: _, studentToDelete }, use) => {
    studentToDelete.current ??= (await registerStudent()).student;
    await use(studentToDelete.current);
  },
});
