import type { APIRequestContext } from '@playwright/test';
import { PetController } from './PetController';

export class PetstoreApi {
  readonly pet: PetController;

  constructor(request: APIRequestContext) {
    this.pet = new PetController(request);
  }
}

export { PetController };
