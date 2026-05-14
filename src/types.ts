export type Screen = 'gps' | 'home' | 'menu' | 'checkout' | 'tracking' | 'success' | 'feedback';

export type Category = 'Best Seller' | 'Món Nóng' | 'Đồ Uống' | 'Combo Nhanh' | 'Món Chay';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  categories: Category[];
  rating: number;
  prepTime: string;
  status: 'available' | 'out_of_stock';
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type OrderStatus = 'waiting' | 'preparing' | 'ready' | 'completed';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  eta: number; // minutes remaining
}
