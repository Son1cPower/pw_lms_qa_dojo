import type { Pet } from '@petstore/schemas';

export type NewPet = Pet & { id: number };

export function buildPetData(): NewPet {
  const id = Date.now() * 1000 + Math.floor(Math.random() * 1000);
  return {
    id,
    name: `qa-dojo-pet-${id}`,
    photoUrls: [`https://example.com/pets/${id}.png`],
    category: { id: 1, name: 'Dogs' },
    tags: [{ id: 1, name: 'qa-dojo' }],
    status: 'available',
  };
}
