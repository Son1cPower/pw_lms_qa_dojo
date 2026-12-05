import { expect } from '@playwright/test';
import type { PetstoreApi } from '@petstore/controllers';
import { step } from '@utils/step';

export class PetService {
  constructor(private readonly api: PetstoreApi) {}

  @step()
  async deleteIfExists(petId: number) {
    const response = await this.api.pet.delete(petId);
    expect([200, 404], `API delete pet ${petId}`).toContain(response.status());
  }
}
