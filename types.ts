
export type Brand = 'Apple' | 'Samsung' | 'Google';
export type Material = 'Silicone' | 'Leather' | 'Hard Case';

export interface Product {
  id: string;
  name: string;
  brand: Brand;
  material: Material;
  compatibility: string;
  price: number;
  image: string;
  badge?: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type ViewState = 'shop' | 'checkout' | 'success' | 'about' | 'privacy' | 'terms' | 'sustainability' | 'contact';

export interface CheckoutDetails {
  email: string;
  fullName: string;
  address: string;
  city: string;
  zipCode: string;
}
