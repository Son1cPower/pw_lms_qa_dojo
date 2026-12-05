import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { Pet } from '@petstore/data/pets';

export class PetController {
  constructor(private readonly request: APIRequestContext) {}

  create(pet: Pet): Promise<APIResponse> {
    return this.request.post('pet', { data: pet });
  }

  get(petId: number): Promise<APIResponse> {
    return this.request.get(`pet/${petId}`);
  }

  delete(petId: number): Promise<APIResponse> {
    return this.request.delete(`pet/${petId}`);
  }
}
