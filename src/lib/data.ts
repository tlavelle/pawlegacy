export interface Pet {
  id: string;
  name: string;
  species: 'dog' | 'cat' | 'bird' | 'rabbit' | 'horse' | 'fish' | 'reptile' | 'other';
  breed: string;
  birthDate?: string;
  deathDate?: string;
  photoUrl: string;
  galleryPhotos: string[];
  ownerName: string;
  story: string;
  traits: string[];
  createdAt: string;
  views: number;
  condolences: Condolence[];
  featured?: boolean;
}

export interface Condolence {
  id: string;
  authorName: string;
  message: string;
  createdAt: string;
  relationship?: string;
}

export const samplePets: Pet[] = [
  {
    id: '1',
    name: 'Buddy',
    species: 'dog',
    breed: 'Golden Retriever',
    birthDate: '2008-03-15',
    deathDate: '2023-11-20',
    photoUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&h=600&fit=crop',
    galleryPhotos: [
      'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&fit=crop',
      'https://images.unsplash.com/photo-1591769225440-811ad7d6eab3?w=800&fit=crop',
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&fit=crop',
    ],
    ownerName: 'Sarah Mitchell',
    story: 'Buddy was more than just a dog — he was family. From the day we brought him home as a tiny golden puppy, he filled our lives with unconditional love. He loved morning walks, playing fetch in the park, and cuddling on the couch during movie nights. Buddy had a special way of knowing when someone was sad and would always come to comfort them with his gentle head nudge. He lived 15 wonderful years and left paw prints on our hearts that will never fade. Rest easy, good boy.',
    traits: ['Loyal', 'Gentle', 'Loved fetch', 'Great with kids', 'Always smiling'],
    createdAt: '2023-11-21',
    views: 1247,
    featured: true,
    condolences: [
      {
        id: 'c1',
        authorName: 'Emily R.',
        message: 'Buddy was the sweetest dog. I will never forget how he used to greet everyone with a wagging tail. Sending love to your family.',
        createdAt: '2023-11-22',
        relationship: 'Neighbor',
      },
      {
        id: 'c2',
        authorName: 'Mark T.',
        message: 'So sorry for your loss. Buddy was a wonderful companion and he clearly had an amazing life with you.',
        createdAt: '2023-11-23',
      },
    ],
  },
  {
    id: '2',
    name: 'Whiskers',
    species: 'cat',
    breed: 'Maine Coon',
    birthDate: '2010-06-01',
    deathDate: '2024-01-15',
    photoUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&h=600&fit=crop',
    galleryPhotos: [
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&fit=crop',
      'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=800&fit=crop',
    ],
    ownerName: 'James Chen',
    story: 'Whiskers was the most magnificent cat I have ever known. With his majestic mane and gentle green eyes, he commanded every room he entered. He was a creature of habit — every morning at 6am sharp, he would sit by the window watching the birds. He loved to be brushed and would purr so loudly you could hear him from another room. Whiskers taught me about patience, grace, and the quiet beauty of companionship.',
    traits: ['Majestic', 'Gentle purrer', 'Bird watcher', 'Lap cat', 'Regal'],
    createdAt: '2024-01-16',
    views: 892,
    featured: true,
    condolences: [
      {
        id: 'c3',
        authorName: 'Lisa M.',
        message: 'What a beautiful boy. Maine Coons are such special cats. He looks like a little lion! My heart goes out to you.',
        createdAt: '2024-01-17',
      },
    ],
  },
  {
    id: '3',
    name: 'Luna',
    species: 'dog',
    breed: 'Siberian Husky',
    birthDate: '2012-12-25',
    deathDate: '2024-03-08',
    photoUrl: 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=600&h=600&fit=crop',
    galleryPhotos: [
      'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=800&fit=crop',
      'https://images.unsplash.com/photo-1547407139-3c921a66005c?w=800&fit=crop',
    ],
    ownerName: 'Maria Rodriguez',
    story: 'Luna came into our life like a beautiful storm. Adopted on Christmas Day 2012, she was named after the moon because her striking blue eyes reminded us of moonlight. She was an adventurer at heart — hiking trails, swimming in lakes, and howling at every siren that passed by. Luna had the most infectious energy and could make anyone smile with her goofy expressions. She was my running partner, my confidante, and my best friend for 12 incredible years.',
    traits: ['Adventurous', 'Howler', 'Loves water', 'Blue eyes', 'Energetic'],
    createdAt: '2024-03-09',
    views: 654,
    featured: true,
    condolences: [
      {
        id: 'c4',
        authorName: 'David K.',
        message: 'Luna sounds like she lived her best life! Huskies are such amazing dogs. She was clearly very loved.',
        createdAt: '2024-03-10',
      },
      {
        id: 'c5',
        authorName: 'Anna P.',
        message: 'The photo of her howling is priceless! What a beautiful soul. Rest in peace, sweet Luna.',
        createdAt: '2024-03-11',
      },
    ],
  },
  {
    id: '4',
    name: 'Coco',
    species: 'bird',
    breed: 'African Grey Parrot',
    birthDate: '1995-08-10',
    deathDate: '2023-09-05',
    photoUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&h=600&fit=crop',
    galleryPhotos: [
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800&fit=crop',
    ],
    ownerName: 'Robert Williams',
    story: 'Coco was the most intelligent creature I have ever met. For 28 years, she was my constant companion, learning to say over 200 words and phrases. She would answer the phone, greet guests with "Hello, beautiful!" and sing along to my guitar playing. Coco could sense emotions and would mimic the sounds of laughter when the house was happy. She taught me that animals have personalities as rich and complex as any human.',
    traits: ['Brilliant', 'Talkative', 'Musical', 'Empathetic', 'Playful'],
    createdAt: '2023-09-06',
    views: 423,
    condolences: [],
  },
  {
    id: '5',
    name: 'Thumper',
    species: 'rabbit',
    breed: 'Holland Lop',
    birthDate: '2016-04-12',
    deathDate: '2024-02-28',
    photoUrl: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&h=600&fit=crop',
    galleryPhotos: [
      'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800&fit=crop',
    ],
    ownerName: 'Sophie Taylor',
    story: 'Thumper was the floppiest, most adorable rabbit you could ever imagine. His ears dragged on the ground and he had the most endearing binky dance when he was happy. He loved fresh basil, belly rubs, and watching TV with us. Thumper would free-roam the house and always find his way to the softest blanket. He brought so much joy to our family, especially to my children who learned compassion and gentleness through caring for him.',
    traits: ['Floppy ears', 'Loves basil', 'Binky dancer', 'Cuddly', 'Gentle'],
    createdAt: '2024-03-01',
    views: 312,
    featured: false,
    condolences: [
      {
        id: 'c6',
        authorName: 'Karen J.',
        message: 'Rabbits are such underrated pets. Thumper sounds absolutely precious. Sending you all love.',
        createdAt: '2024-03-02',
      },
    ],
  },
  {
    id: '6',
    name: 'Shadow',
    species: 'cat',
    breed: 'Russian Blue',
    birthDate: '2009-10-31',
    deathDate: '2024-04-10',
    photoUrl: 'https://images.unsplash.com/photo-1511044568899-32c911a9ae86?w=600&h=600&fit=crop',
    galleryPhotos: [
      'https://images.unsplash.com/photo-1511044568899-32c911a9ae86?w=800&fit=crop',
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=800&fit=crop',
    ],
    ownerName: 'Michael Brown',
    story: 'Shadow earned his name from his sleek grey coat and his tendency to follow me everywhere like a little shadow. A Halloween adoption that turned into the best decision of my life. He was quiet, dignified, and had the most comforting presence. On my hardest days, Shadow would curl up on my chest and purr until I fell asleep. He was my therapy cat before I even knew I needed one. 15 years of unwavering companionship.',
    traits: ['Shadow-like', 'Quiet', 'Comforting', 'Loyal', 'Dignified'],
    createdAt: '2024-04-11',
    views: 567,
    featured: false,
    condolences: [],
  },
];

export function getPetById(id: string): Pet | undefined {
  return samplePets.find(pet => pet.id === id);
}

export function getFeaturedPets(): Pet[] {
  return samplePets.filter(pet => pet.featured);
}

export function getAllPets(): Pet[] {
  return samplePets;
}

export function searchPets(query: string): Pet[] {
  const lowerQuery = query.toLowerCase();
  return samplePets.filter(pet =>
    pet.name.toLowerCase().includes(lowerQuery) ||
    pet.breed.toLowerCase().includes(lowerQuery) ||
    pet.species.toLowerCase().includes(lowerQuery) ||
    pet.ownerName.toLowerCase().includes(lowerQuery)
  );
}

export function getSpeciesEmoji(species: string): string {
  const emojis: Record<string, string> = {
    dog: '🐕',
    cat: '🐈',
    bird: '🐦',
    rabbit: '🐇',
    horse: '🐴',
    fish: '🐟',
    reptile: '🦎',
    other: '🐾',
  };
  return emojis[species] || '🐾';
}
