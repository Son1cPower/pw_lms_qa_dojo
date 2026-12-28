import type { APIResponse } from '@playwright/test';
import type { Api } from '@controllers';
import { buildCourseData, type Course } from './courses';
import type { RegisteredUser } from './users';

type Targets = { course: Course; student: RegisteredUser };

export type AdminOnlyRequestCase = {
  id: string;
  name: string;
  send: (api: Api, targets: Targets) => Promise<APIResponse>;
};

export const adminOnlyRequestCases: AdminOnlyRequestCase[] = [
  {
    id: 'API-0009',
    name: 'create a course',
    send: (api) => api.courses.create(buildCourseData()),
  },
  {
    id: 'API-0010',
    name: 'update a course',
    send: (api, { course }) => api.courses.update(course.id, buildCourseData()),
  },
  {
    id: 'API-0011',
    name: 'delete a course',
    send: (api, { course }) => api.courses.delete(course.id),
  },
  {
    id: 'API-0012',
    name: 'add a student to a course',
    send: (api, { course, student }) => api.courses.addStudent(course.id, student.email),
  },
  {
    id: 'API-0013',
    name: 'delete a user',
    send: (api, { student }) => api.users.delete(student.id),
  },
];
