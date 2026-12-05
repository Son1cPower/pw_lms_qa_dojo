import type { PetstoreApi } from '@petstore/controllers';
import { PetService } from './PetService';

export class PetstoreServices {
  readonly pet: PetService;

  constructor(api: PetstoreApi) {
    this.pet = new PetService(api);
  }
}

export { PetService };
