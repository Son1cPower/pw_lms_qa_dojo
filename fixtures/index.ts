import { mergeTests } from '@playwright/test';
import { test as appTest } from './app';
import { test as authTest } from './auth';
import { test as consoleTest } from './console';

export const test = mergeTests(appTest, authTest, consoleTest);
export { expect } from '@playwright/test';
