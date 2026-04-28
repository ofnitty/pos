export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  category: string;
  image: string;
  images?: string[];
  hasVariants?: boolean;
  hasModifiers?: boolean;
  hasOptionals?: boolean;
  hasAdditionals?: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  variants?: string[];
  modifiers?: string[];
  optionals?: string[];
  additionals?: Additional[];
  observations?: string;
  totalPrice: number;
}

export interface Additional {
  id: string;
  name: string;
  price: number;
  selected: boolean;
}

export interface Table {
  id: string;
  number: string;
  sector: 'Principal' | 'Terraço' | 'Balcão' | 'Privado';
  status: 'free' | 'occupied' | 'critical';
  occupiedSince?: Date;
  consumedValue?: number;
  clientsCount?: number;
  items?: CartItem[];
}

export interface Profile {
  id: string;
  name: string;
  email?: string;
  avatar: string;
  consumedValue: number;
  items: CartItem[];
}

export type OrderType = 'local' | 'takeaway' | 'delivery';

export type ScreenName = 
  | 'home'
  | 'catalog'
  | 'tables'
  | 'tableDetail'
  | 'profiles'
  | 'splitBill';
