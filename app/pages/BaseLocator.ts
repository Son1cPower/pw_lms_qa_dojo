import type { Locator } from '@playwright/test';

export abstract class BaseLocator {
  constructor(protected readonly baseLocator: Locator) {}
}
