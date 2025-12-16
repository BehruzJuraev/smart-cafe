export interface Restaurant {
  id: number;
  name: string;
  description?: string;
}

export interface Table {
  id: number;
  number: number;
  qrCode: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  order: number;
}

export interface MenuItem {
  id: number;
  name: string;
  description?: string;
  price: number;
  categoryId: number;
  image?: string;
  available: boolean;
}

export type OrderStatus = 'NEW' | 'COOKING' | 'READY' | 'SERVED';

export interface OrderItem {
  id: number;
  menuItemId: number;
  menuItem: MenuItem;
  quantity: number;
  price: number;
}

export interface Order {
  id: number;
  tableId: number;
  table: Table;
  status: OrderStatus;
  items: OrderItem[];
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

