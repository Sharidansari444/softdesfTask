import { Product } from '../types';
import shose1 from '../assets/shose 1.png';
import shose2 from '../assets/shose2.png';
import shose3 from '../assets/shose3.png';
import shose4 from '../assets/shose4.png';
import shose5 from '../assets/shose5.png';
import shose6 from '../assets/shose6.png';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Nike Air Max 270 React',
    price: 299.43,
    discountPrice: 534.33,
    discountPercent: 24,
    ratingValue: 4.2,
    ratingCount: 128,
    isHot: true,
    colors: ['#006CFF', '#FC3E39', '#171717', '#FFF600', '#FF00B4'],
    category: 'Sneakers',
    imageUrl: shose1,
    brand: 'Nike'
  },
  {
    id: '2',
    name: 'Adidas Ultraboost 22',
    price: 189.99,
    discountPrice: 220.00,
    discountPercent: 14,
    ratingValue: 4.5,
    ratingCount: 89,
    isHot: false,
    colors: ['#171717', '#FFFFFF', '#FC3E39'],
    category: 'Sneakers',
    imageUrl: shose2,
    brand: 'Adidas'
  },
  {
    id: '3',
    name: 'Nike Air Force 1',
    price: 90.00,
    discountPrice: 120.00,
    discountPercent: 25,
    ratingValue: 4.3,
    ratingCount: 256,
    isHot: true,
    colors: ['#FFFFFF', '#171717', '#006CFF'],
    category: 'Sneakers',
    imageUrl: shose3,
    brand: 'Nike'
  },
  {
    id: '4',
    name: 'Converse Chuck Taylor All Star',
    price: 65.00,
    discountPrice: 80.00,
    discountPercent: 19,
    ratingValue: 4.1,
    ratingCount: 312,
    isHot: false,
    colors: ['#171717', '#FFFFFF', '#FC3E39', '#FFF600'],
    category: 'Sneakers',
    imageUrl: shose4,
    brand: 'Converse'
  },
  {
    id: '5',
    name: 'Puma RS-X Reinvention',
    price: 110.00,
    discountPrice: 140.00,
    discountPercent: 21,
    ratingValue: 4.0,
    ratingCount: 78,
    isHot: true,
    colors: ['#171717', '#FC3E39', '#006CFF'],
    category: 'Sneakers',
    imageUrl: shose5,
    brand: 'Puma'
  },
  {
    id: '6',
    name: 'Vans Old Skool',
    price: 75.00,
    discountPrice: 90.00,
    discountPercent: 17,
    ratingValue: 4.4,
    ratingCount: 198,
    isHot: false,
    colors: ['#171717', '#FFFFFF', '#FC3E39'],
    category: 'Sneakers',
    imageUrl: shose6,
    brand: 'Vans'
  },
 
];


