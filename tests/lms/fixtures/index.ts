import { mergeTests } from '@playwright/test';
import { test as appTest } from './app';
import { test as authTest } from './auth';
import { test as consoleTest } from './console';
import { test as coursesTest } from './courses';

export const test = mergeTests(appTest, authTest, coursesTest, consoleTest);
export { expect } from '@playwright/test';
