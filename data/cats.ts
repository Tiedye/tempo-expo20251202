import { CatPhoto } from '@/types/cat';

export const CAT_PHOTOS: CatPhoto[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&q=80',
    breed: 'Persian',
    color: 'Orange',
    tags: ['fluffy', 'cute', 'indoor'],
    description: 'Adorable orange Persian cat with fluffy fur'
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1573865526739-10c1d3a1f0cc?w=800&q=80',
    breed: 'Tabby',
    color: 'Gray',
    tags: ['playful', 'outdoor', 'curious'],
    description: 'Curious gray tabby exploring outdoors'
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=800&q=80',
    breed: 'Siamese',
    color: 'Cream',
    tags: ['elegant', 'blue-eyes', 'indoor'],
    description: 'Elegant Siamese with striking blue eyes'
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&q=80',
    breed: 'British Shorthair',
    color: 'Gray',
    tags: ['chubby', 'cute', 'sleepy'],
    description: 'Chubby British Shorthair looking adorable'
  },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=800&q=80',
    breed: 'Maine Coon',
    color: 'Brown',
    tags: ['large', 'fluffy', 'majestic'],
    description: 'Majestic Maine Coon with luxurious fur'
  },
  {
    id: '6',
    url: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=800&q=80',
    breed: 'Tabby',
    color: 'Orange',
    tags: ['kitten', 'playful', 'tiny'],
    description: 'Tiny orange tabby kitten'
  },
  {
    id: '7',
    url: 'https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=800&q=80',
    breed: 'Calico',
    color: 'Multi',
    tags: ['colorful', 'unique', 'outdoor'],
    description: 'Beautiful calico with unique coloring'
  },
  {
    id: '8',
    url: 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=800&q=80',
    breed: 'Scottish Fold',
    color: 'White',
    tags: ['cute', 'folded-ears', 'indoor'],
    description: 'Adorable Scottish Fold with folded ears'
  },
  {
    id: '9',
    url: 'https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?w=800&q=80',
    breed: 'Bengal',
    color: 'Spotted',
    tags: ['wild', 'athletic', 'exotic'],
    description: 'Exotic Bengal with wild markings'
  },
  {
    id: '10',
    url: 'https://images.unsplash.com/photo-1561948955-570b270e7c36?w=800&q=80',
    breed: 'Ragdoll',
    color: 'Cream',
    tags: ['fluffy', 'blue-eyes', 'gentle'],
    description: 'Gentle Ragdoll with beautiful blue eyes'
  },
  {
    id: '11',
    url: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=800&q=80',
    breed: 'Tabby',
    color: 'Gray',
    tags: ['sleepy', 'cozy', 'indoor'],
    description: 'Cozy gray tabby taking a nap'
  },
  {
    id: '12',
    url: 'https://images.unsplash.com/photo-1548681528-6a5c45b66b42?w=800&q=80',
    breed: 'Black Cat',
    color: 'Black',
    tags: ['mysterious', 'elegant', 'green-eyes'],
    description: 'Mysterious black cat with green eyes'
  }
];

export const BREEDS = Array.from(new Set(CAT_PHOTOS.map(cat => cat.breed))).sort();
export const COLORS = Array.from(new Set(CAT_PHOTOS.map(cat => cat.color))).sort();
export const ALL_TAGS = Array.from(new Set(CAT_PHOTOS.flatMap(cat => cat.tags))).sort();
