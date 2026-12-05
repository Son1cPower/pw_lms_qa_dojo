import { env } from '@config/env';

export type Credentials = { email: string; password: string };
export type User = Credentials & { name: string };
export type RegisteredUser = User & { id: string };

export const users = {
  admin: { name: 'Адміністратор', email: env.ADMIN_EMAIL, password: env.ADMIN_PASSWORD },
  student: { name: 'Студент', email: env.STUDENT_EMAIL, password: env.STUDENT_PASSWORD },
} as const satisfies Record<string, User>;

export function buildStudentData(): User {
  const id = `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}`;
  return { name: `Student ${id}`, email: `student-${id}@dojo.test`, password: `Pass-${id}` };
}
