export interface Perfume {
  id: string
  name: string
  brand: string
  description: string
  price: number
  image: string
  category: FragranceFamily
  topNotes: string[]
  middleNotes: string[]
  baseNotes: string[]
  size: string
  inStock: boolean
}

export type FragranceFamily = 'Floral' | 'Woody' | 'Fresh' | 'Oriental' | 'All'

export interface PerfumeFilter {
  category: FragranceFamily
  searchQuery: string
  priceRange: {
    min: number
    max: number
  }
}
