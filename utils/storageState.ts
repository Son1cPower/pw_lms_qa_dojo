import fs from 'node:fs';
import path from 'node:path';
import { request } from '@playwright/test';
import { Api } from '@controllers';
import { env } from '@config/env';
import type { Credentials } from '@data/users';
import { AuthService } from '@services';

const AUTH_DIR = path.resolve(__dirname, '../.auth', env.TEST_ENV);

export async function getStorageState(user: Credentials): Promise<string> {
  const file = path.join(AUTH_DIR, `${user.email}.json`);

  if (fs.existsSync(file) && (await isSessionAlive(file))) return file;

  const api = await request.newContext({ baseURL: env.APP_URL });
  try {
    await new AuthService(new Api(api)).signIn(user);
    await api.storageState({ path: file });
  } finally {
    await api.dispose();
  }
  return file;
}

async function isSessionAlive(storageState: string): Promise<boolean> {
  const api = await request.newContext({ baseURL: env.APP_URL, storageState });
  try {
    const response = await api.get('/dashboard', { maxRedirects: 0 });
    return response.status() === 200;
  } finally {
    await api.dispose();
  }
}
