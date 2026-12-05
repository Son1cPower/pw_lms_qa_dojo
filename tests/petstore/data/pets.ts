export type PetStatus = 'available' | 'pending' | 'sold';

export type Pet = {
  id: number;
  name: string;
  photoUrls: string[];
  category?: { id: number; name: string };
  tags?: { id: number; name: string }[];
  status?: PetStatus;
};

export function buildPetData(): Pet {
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
