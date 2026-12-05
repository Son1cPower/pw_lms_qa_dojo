import { test, expect } from '@petstore/fixtures';
import { definitionSchema, responseSchema } from '@petstore/schemas';

test.describe('Create a pet', () => {
  test(
    '[PET-0001] created pet is returned and can be read by id',
    { tag: ['@api', '@pet'] },
    async ({ api, newPetData }) => {
      await test.step('Create the pet', async () => {
        const response = await api.pet.create(newPetData);
        expect(response.status()).toBe(200);
        const body: unknown = await response.json();
        expect(body).toMatchSchema(definitionSchema('Pet'));
        expect(body).toEqual(newPetData);
      });

      await test.step('Read the pet by id', async () => {
        const response = await api.pet.get(newPetData.id);
        expect(response.status()).toBe(200);
        const body: unknown = await response.json();
        expect(body).toMatchSchema(responseSchema('get', '/pet/{petId}', 200));
        expect(body).toEqual(newPetData);
      });
    },
  );
});
