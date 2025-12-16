import { Order, OrderStatus } from '../types';
import {
  getOrders,
  getOrdersByStatus,
  getOrderById,
  createOrder,
  updateOrderStatus,
  getOrdersByTableId,
  deleteOrdersByTableId,
} from '../mockData';

export class OrderService {
  static getAllOrders(): Order[] {
    return getOrders();
  }

  static getOrdersByStatus(status: OrderStatus): Order[] {
    return getOrdersByStatus(status);
  }

  static getOrderById(id: number): Order | undefined {
    return getOrderById(id);
  }

  static createOrder(tableId: number, items: Array<{ menuItemId: number; quantity: number }>): Order {
    return createOrder(tableId, items);
  }

  static updateOrderStatus(orderId: number, status: OrderStatus): Order | null {
    return updateOrderStatus(orderId, status);
  }

  static getOrdersByTableId(tableId: number): Order[] {
    return getOrdersByTableId(tableId);
  }

  static deleteOrdersByTableId(tableId: number): void {
    return deleteOrdersByTableId(tableId);
  }
}
