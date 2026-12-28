import { expect } from '@playwright/test';
import type { Api } from '@controllers';
import type { Course, CourseData } from '@data/courses';
import { step } from '@utils/step';

export class CoursesService {
  constructor(private readonly api: Api) {}

  @step()
  async create(course: CourseData): Promise<Course> {
    const response = await this.api.courses.create(course);
    await expect(response, `API create course "${course.title}"`).toBeOK();
    const body = (await response.json()) as { id: string };
    return { ...course, id: body.id };
  }

  @step()
  async deleteIfExists(courseId: string) {
    const response = await this.api.courses.delete(courseId);
    expect([200, 404], `API delete course ${courseId}`).toContain(response.status());
  }
}
