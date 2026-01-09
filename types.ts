
export type Category = 'Celulares' | 'Accesorios' | 'Relojes' | 'Audio';
export type Condition = 'Nuevo' | 'Usado - Como Nuevo' | 'Usado - Bueno' | 'Usado - Regular';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  condition: Condition;
  price: number;
  originalPrice?: number;
  description: string;
  storage?: string;
  ram?: string;
  batteryHealth?: number;
  physicalStatus?: string; // e.g., "10/10"
  functionalStatus?: string; // e.g., "10/10"
  warranty: string;
  images: string[];
  isSold: boolean;
  isFeatured: boolean;
  stock: number;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  username: string;
}
