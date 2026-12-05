import { expect as baseExpect, test as base } from '@playwright/test';
import { PetstoreApi } from '@petstore/controllers';
import { PetstoreServices } from '@petstore/services';
import { schemaErrors } from '@petstore/schemas';
import { buildPetData, type NewPet } from '@petstore/data/pets';

type PetstoreFixtures = {
  api: PetstoreApi;
  services: PetstoreServices;
  newPetData: NewPet;
};

export const test = base.extend<PetstoreFixtures>({
  api: async ({ request }, use) => {
    await use(new PetstoreApi(request));
  },
  services: async ({ api }, use) => {
    await use(new PetstoreServices(api));
  },
  newPetData: async ({ services }, use) => {
    const pet = buildPetData();
    await use(pet);
    await services.pet.deleteIfExists(pet.id);
  },
});

export const expect = baseExpect.extend({
  toMatchSchema(received: unknown, schemaRef: string) {
    const errors = schemaErrors(schemaRef, received);
    return {
      name: 'toMatchSchema',
      pass: errors === null,
      expected: schemaRef,
      actual: received,
      message: () =>
        errors === null
          ? `Expected value not to match ${schemaRef}`
          : `Value does not match ${schemaRef}:\n${errors}\n\nReceived: ${JSON.stringify(received, null, 2)}`,
    };
  },
});
