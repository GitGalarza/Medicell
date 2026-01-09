
import { Product } from './types';

export const WHATSAPP_NUMBER = "+593982336355";
export const STORE_NAME = "MediCell";
export const STORE_LOCATION = "Epiclachima Entre José Antonio Eguiguren Y Colón, Loja (A Lado del Gym Steward Gym)";

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    brand: 'Apple',
    category: 'Celulares',
    condition: 'Usado - Como Nuevo',
    price: 800,
    originalPrice: 1199,
    description: 'Color Black Titanium, versión ESIM. Equipo garantizado con excelente rendimiento.',
    storage: '256GB',
    batteryHealth: 99,
    physicalStatus: '10/10',
    functionalStatus: '10/10',
    warranty: 'Garantía Real MediCell',
    images: ['https://scontent.cdninstagram.com/v/t39.30808-6/458843577_18218933390280459_4855660882195040431_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=18de74&_nc_ohc=2Xp2-W78PpsQ7kNvgFAWjWf&_nc_ht=scontent.cdninstagram.com&oh=00_AYC3zB3fWkHn7uBvW_eCgO8n8N-H7s9e8x4J9uSjE7pL-A&oe=65EF6D54', 'https://picsum.photos/id/160/800/800'],
    isSold: true,
    isFeatured: true,
    stock: 0,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'Celulares',
    condition: 'Nuevo',
    price: 1050,
    description: 'Integración completa con Galaxy AI y la mejor pantalla del mercado. Sellado.',
    storage: '512GB',
    ram: '12GB',
    warranty: '1 Año de Fábrica',
    images: ['https://picsum.photos/id/1/800/800'],
    isSold: false,
    isFeatured: true,
    stock: 3,
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    name: 'AirPods Pro Gen 2',
    brand: 'Apple',
    category: 'Audio',
    condition: 'Nuevo',
    price: 249,
    description: 'Cancelación de ruido activa mejorada y audio espacial.',
    warranty: '1 Año MediCell',
    images: ['https://picsum.photos/id/3/800/800'],
    isSold: false,
    isFeatured: true,
    stock: 10,
    createdAt: new Date().toISOString()
  }
];
