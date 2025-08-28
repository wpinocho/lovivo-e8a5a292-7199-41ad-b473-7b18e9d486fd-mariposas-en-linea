import { Product } from '../types/product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Mariposa Monarca',
    scientificName: 'Danaus plexippus',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?w=500&h=400&fit=crop',
    description: 'La icónica mariposa Monarca, famosa por su migración épica. Sus alas naranjas con bordes negros la hacen inconfundible.',
    category: 'native',
    wingspan: '8.9-10.2 cm',
    habitat: 'Campos abiertos, jardines, praderas',
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Mariposa Azul Morpho',
    scientificName: 'Morpho peleides',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=400&fit=crop',
    description: 'Espectacular mariposa tropical con alas azul iridiscente que brillan como joyas bajo la luz del sol.',
    category: 'tropical',
    wingspan: '12-15 cm',
    habitat: 'Selvas tropicales de América Central y del Sur',
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'Mariposa Cola de Golondrina',
    scientificName: 'Papilio machaon',
    price: 32.99,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=400&fit=crop',
    description: 'Elegante mariposa con distintivas "colas" en sus alas posteriores y hermosos patrones amarillos y negros.',
    category: 'temperate',
    wingspan: '6.5-8.6 cm',
    habitat: 'Jardines, campos, montañas',
    inStock: true,
    featured: false
  },
  {
    id: '4',
    name: 'Mariposa Alas de Cristal',
    scientificName: 'Greta oto',
    price: 67.99,
    image: 'https://images.unsplash.com/photo-1444927714506-8492d94b5ba0?w=500&h=400&fit=crop',
    description: 'Fascinante mariposa con alas transparentes que parecen cristal, una verdadera maravilla de la naturaleza.',
    category: 'exotic',
    wingspan: '5.6-6.1 cm',
    habitat: 'Bosques nubosos de América Central',
    inStock: true,
    featured: true
  },
  {
    id: '5',
    name: 'Mariposa Tigre',
    scientificName: 'Parides photinus',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=400&fit=crop',
    description: 'Impresionante mariposa con patrones que recuerdan las rayas de un tigre, en tonos negros y dorados.',
    category: 'tropical',
    wingspan: '7-9 cm',
    habitat: 'Selvas húmedas tropicales',
    inStock: false,
    featured: false
  },
  {
    id: '6',
    name: 'Mariposa Emperador Púrpura',
    scientificName: 'Apatura iris',
    price: 76.99,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=400&fit=crop',
    description: 'Majestuosa mariposa con reflejos púrpura iridiscente, considerada una de las más hermosas de Europa.',
    category: 'temperate',
    wingspan: '6-7.5 cm',
    habitat: 'Bosques caducifolios cerca de ríos',
    inStock: true,
    featured: false
  }
];