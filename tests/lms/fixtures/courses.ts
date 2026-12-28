import { buildCourseData, type Course } from '@data/courses';
import { test as authTest } from './auth';

type CourseFixtures = {
  newCourse: Course;
};

export const test = authTest.extend<CourseFixtures>({
  newCourse: async ({ adminServices }, use) => {
    const course = await adminServices.courses.create(buildCourseData());
    await use(course);
    await adminServices.courses.deleteIfExists(course.id);
  },
});
