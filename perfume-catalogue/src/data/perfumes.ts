export interface Perfume {
  id: number;
  name: string;
  brand: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string;
}

export const perfumes: Perfume[] = [
  {
    id: 1,
    name: 'Floral Bliss',
    brand: 'Essence Co.',
    price: 75,
    description: 'A delicate blend of jasmine and rose.',
    imageUrl: 'https://via.placeholder.com/300x300/FFB6C1/000000?text=Floral+Bliss',
    category: 'Floral'
  },
  {
    id: 2,
    name: 'Citrus Zest',
    brand: 'Fresh Scents',
    price: 60,
    description: 'Refreshing lemon and orange notes.',
    imageUrl: 'https://via.placeholder.com/300x300/FFFF00/000000?text=Citrus+Zest',
    category: 'Citrus'
  },
  {
    id: 3,
    name: 'Woody Essence',
    brand: 'Nature Perfumes',
    price: 90,
    description: 'Deep sandalwood and cedar aroma.',
    imageUrl: 'https://via.placeholder.com/300x300/8B4513/FFFFFF?text=Woody+Essence',
    category: 'Woody'
  },
  {
    id: 4,
    name: 'Oriental Spice',
    brand: 'Exotic Aromas',
    price: 85,
    description: 'Warm vanilla and cinnamon blend.',
    imageUrl: 'https://via.placeholder.com/300x300/FF6347/FFFFFF?text=Oriental+Spice',
    category: 'Oriental'
  },
  {
    id: 5,
    name: 'Fresh Aqua',
    brand: 'Ocean Breeze',
    price: 55,
    description: 'Cool marine and aquatic notes.',
    imageUrl: 'https://via.placeholder.com/300x300/00CED1/FFFFFF?text=Fresh+Aqua',
    category: 'Aquatic'
  },
  {
    id: 6,
    name: 'Rose Garden',
    brand: 'Bloom Perfumes',
    price: 70,
    description: 'Classic rose with a modern twist.',
    imageUrl: 'https://via.placeholder.com/300x300/FF69B4/FFFFFF?text=Rose+Garden',
    category: 'Floral'
  }
];