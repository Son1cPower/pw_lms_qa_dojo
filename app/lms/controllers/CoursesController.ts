import type { APIResponse } from '@playwright/test';
import type { CourseData } from '@data/courses';
import { BaseController } from './BaseController';

export class CoursesController extends BaseController {
  create(course: CourseData): Promise<APIResponse> {
    return this.post('/api/courses', { data: course });
  }

  delete(courseId: string): Promise<APIResponse> {
    return super.delete(`/api/courses/${courseId}`);
  }

  enroll(courseId: string): Promise<APIResponse> {
    return this.post(`/api/courses/${courseId}/enroll`);
  }
}
