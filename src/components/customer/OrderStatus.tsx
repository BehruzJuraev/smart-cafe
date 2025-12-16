import { useEffect, useState } from 'react';
import { Order, OrderStatus as OrderStatusType } from '../../types';
import { OrderService } from '../../services/orderService';
import { formatCurrency } from '../../utils/currency';
import './OrderStatus.css';

interface OrderStatusProps {
  orderId: number;
}

const statusMessages: Record<OrderStatusType, string> = {
  NEW: 'Ваш заказ принят',
  COOKING: 'Готовим ваш заказ',
  READY: 'Заказ готов',
  SERVED: 'Заказ выдан',
};

const statusIcons: Record<OrderStatusType, string> = {
  NEW: '📋',
  COOKING: '👨‍🍳',
  READY: '✅',
  SERVED: '🎉',
};

function OrderStatus({ orderId }: OrderStatusProps) {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const loadOrder = () => {
      const currentOrder = OrderService.getOrderById(orderId);
      setOrder(currentOrder || null);
    };

    loadOrder();
    const interval = setInterval(loadOrder, 2000);
    return () => clearInterval(interval);
  }, [orderId]);

  if (!order) {
    return (
      <div className="order-status">
        <div className="loading">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="order-status">
      <div className="order-status-header">
        <div className="status-icon">{statusIcons[order.status]}</div>
        <h2>{statusMessages[order.status]}</h2>
        <p className="order-number">Заказ №{order.id}</p>
      </div>

      <div className="order-items">
        <h3>Ваш заказ:</h3>
        {order.items.map(item => (
          <div key={item.id} className="order-item">
            <span className="order-item-name">
              {item.menuItem.name} × {item.quantity}
            </span>
            <span className="order-item-price">
              {formatCurrency(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="order-total">
        <span>Итого:</span>
        <span className="total-price">{formatCurrency(order.totalPrice)}</span>
      </div>

      <div className="order-info">
        <p>Стол №{order.table.number}</p>
        <p className="order-time">
          Создан: {new Date(order.createdAt).toLocaleTimeString('ru-RU')}
        </p>
      </div>
    </div>
  );
}

export default OrderStatus;

