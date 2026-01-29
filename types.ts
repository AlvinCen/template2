export enum ProductCategory {
  AYAM = 'Ayam Petelur',
  PUYUH = 'Puyuh Petelur',
  KELINCI = 'Kelinci',
  BURUNG = 'Burung & Aviary',
  LAINNYA = 'Lainnya'
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  features: string[];
  imageUrl: string;
  shopeeUrl: string;
  priceRange?: string; // Optional price range display
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface BrandStrategy {
  name: string;
  role: string;
  description: string;
}