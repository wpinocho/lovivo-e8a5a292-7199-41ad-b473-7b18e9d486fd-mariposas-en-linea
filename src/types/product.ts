export interface Product {
  id: string;
  name: string;
  scientificName: string;
  price: number;
  image: string;
  description: string;
  category: 'tropical' | 'temperate' | 'exotic' | 'native';
  wingspan: string;
  habitat: string;
  inStock: boolean;
  featured: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}