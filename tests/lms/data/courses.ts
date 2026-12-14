export type CourseData = {
  title: string;
  description: string;
  category: string;
  published: boolean;
};

export type Course = CourseData & { id: string };

export function buildCourseData(overrides: Partial<CourseData> = {}): CourseData {
  const id = `${Date.now().toString(36)}-${crypto.randomUUID().slice(0, 8)}`;
  return {
    title: `QA Dojo course ${id}`,
    description: `Course created by an automated test (${id}).`,
    category: 'QA Dojo',
    published: true,
    ...overrides,
  };
}
