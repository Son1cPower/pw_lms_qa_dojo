import { request, test as base, type APIRequestContext } from '@playwright/test';
import { Api } from '@controllers';
import { env } from '@config/env';
import { buildStudentData, users, type Credentials, type RegisteredUser } from '@data/users';
import { AuthService, Services } from '@services';
import { getStorageState } from '@utils/storageState';

type StorageState = Awaited<ReturnType<APIRequestContext['storageState']>>;
type StudentRegistration = { student: RegisteredUser; state: StorageState };

type AuthFixtures = {
  userToLogin: Credentials | 'newStudent' | undefined;
  newStudent: RegisteredUser;
  registerNewStudent: () => Promise<StudentRegistration>;
  userIdsToDelete: string[];
};

type AdminFixtures = {
  adminServices: Services;
};

async function registerStudent(): Promise<StudentRegistration> {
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

  userIdsToDelete: async ({ adminServices }, use) => {
    const ids: string[] = [];
    await use(ids);
    for (const id of ids) await adminServices.users.delete(id);
  },

  registerNewStudent: async ({ userIdsToDelete }, use) => {
    let registration: Promise<StudentRegistration> | undefined;
    await use(
      () =>
        (registration ??= registerStudent().then((result) => {
          userIdsToDelete.push(result.student.id);
          return result;
        })),
    );
  },

  storageState: async ({ userToLogin, storageState, registerNewStudent }, use) => {
    if (userToLogin === 'newStudent') await use((await registerNewStudent()).state);
    else await use(userToLogin ? await getStorageState(userToLogin) : storageState);
  },

  newStudent: async ({ registerNewStudent }, use) => {
    await use((await registerNewStudent()).student);
  },
});
