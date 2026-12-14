import type { User } from './users';

type InvalidSignUpCase = {
  id: string;
  name: string;
  field: keyof User;
  overrides: Partial<User>;
};

export type InvalidSignUpApiCase = InvalidSignUpCase & { error: string };

export const invalidSignUpFormCases: InvalidSignUpCase[] = [
  {
    id: 'E2E-0005',
    name: 'an email without @',
    field: 'email',
    overrides: { email: 'student.dojo.test' },
  },
  {
    id: 'E2E-0006',
    name: 'a 7-character password',
    field: 'password',
    overrides: { password: 'Short-1' },
  },
  { id: 'E2E-0007', name: 'a 1-character name', field: 'name', overrides: { name: 'A' } },
];

export const invalidSignUpApiCases: InvalidSignUpApiCase[] = [
  {
    id: 'API-0003',
    name: 'an email without @',
    field: 'email',
    overrides: { email: 'student.dojo.test' },
    error: 'Вкажіть коректний email',
  },
  {
    id: 'API-0004',
    name: 'a 7-character password',
    field: 'password',
    overrides: { password: 'Short-1' },
    error: 'Пароль — щонайменше 8 символів',
  },
  {
    id: 'API-0005',
    name: 'a 1-character name',
    field: 'name',
    overrides: { name: 'A' },
    error: 'Вкажіть ім’я',
  },
];
