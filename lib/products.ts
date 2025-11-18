import { Product } from '@/types';

// Sample products - will be replaced with actual products from photo analysis
// To add real products:
// 1. Add perfume photos to public/images/perfumes/
// 2. Update this array with product details
export const products: Product[] = [
  {
    id: '1',
    name: 'Sauvage',
    brand: 'Dior',
    description: 'Un parfum masculin cu note proaspete și lemnoase. O esență puternică și elegantă pentru bărbatul modern.',
    gender: 'masculin',
    price: 279,
    image: 'https://via.placeholder.com/400x600/1e3a8a/ffffff?text=Dior+Sauvage',
  },
  {
    id: '2',
    name: 'La Vie Est Belle',
    brand: 'Lancôme',
    description: 'Un parfum feminin cu note florale și dulci. O esență rafinată și seducătoare pentru femeia contemporană.',
    gender: 'feminin',
    price: 279,
    image: 'https://via.placeholder.com/400x600/ec4899/ffffff?text=Lancome',
  },
  {
    id: '3',
    name: 'Acqua di Giò',
    brand: 'Giorgio Armani',
    description: 'Un parfum masculin cu note marine și citrice. O esență proaspătă și revigorantă pentru orice ocazie.',
    gender: 'masculin',
    price: 279,
    image: 'https://via.placeholder.com/400x600/0891b2/ffffff?text=Armani',
  },
  {
    id: '4',
    name: 'Black Opium',
    brand: 'Yves Saint Laurent',
    description: 'Un parfum feminin cu note orientale și cafeină. O esență misterioasă și seducătoare pentru seara perfectă.',
    gender: 'feminin',
    price: 279,
    image: 'https://via.placeholder.com/400x600/7c2d12/ffffff?text=YSL',
  },
  {
    id: '5',
    name: 'One Million',
    brand: 'Paco Rabanne',
    description: 'Un parfum masculin cu note picante și lemnoase. O esență captivantă și seducătoare.',
    gender: 'masculin',
    price: 279,
    image: 'https://via.placeholder.com/400x600/d97706/ffffff?text=Paco+Rabanne',
  },
  {
    id: '6',
    name: 'Good Girl',
    brand: 'Carolina Herrera',
    description: 'Un parfum feminin cu note florale și orientale. O esență elegantă și sofisticată.',
    gender: 'feminin',
    price: 279,
    image: 'https://via.placeholder.com/400x600/991b1b/ffffff?text=CH+Good+Girl',
  },
];
