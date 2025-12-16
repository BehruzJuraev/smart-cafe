import { useEffect, useState } from 'react';
import { Order } from '../../types';
import { OrderService } from '../../services/orderService';
import { formatCurrency } from '../../utils/currency';
import './OrdersList.css';

interface OrdersListProps {
  tableId: number;
  onOrderSelect: (orderId: number) => void;
}

const statusMessages: Record<Order['status'], string> = {
  NEW: 'Принят',
  COOKING: 'Готовится',
  READY: 'Готов',
  SERVED: 'Выдан',
};

const statusColors: Record<Order['status'], string> = {
  NEW: '#4CAF50',
  COOKING: '#FF9800',
  READY: '#2196F3',
  SERVED: '#9E9E9E',
};

function OrdersList({ tableId, onOrderSelect }: OrdersListProps) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const loadOrders = () => {
      const tableOrders = OrderService.getOrdersByTableId(tableId);
      // Сортируем по дате создания (новые сверху)
      const sorted = [...tableOrders].sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setOrders(sorted);
    };

    loadOrders();
    const interval = setInterval(loadOrders, 2000);
    return () => clearInterval(interval);
  }, [tableId]);

  if (orders.length === 0) {
    return (
      <div className="orders-list-empty">
        <p>У вас пока нет заказов</p>
      </div>
    );
  }

  return (
    <div className="orders-list">
      <h3>Ваши заказы ({orders.length})</h3>
      {orders.map(order => (
        <div 
          key={order.id} 
          className="order-card"
          onClick={() => onOrderSelect(order.id)}
        >
          <div className="order-card-header">
            <div>
              <h4>Заказ №{order.id}</h4>
              <p className="order-time">
                {new Date(order.createdAt).toLocaleString('ru-RU')}
              </p>
            </div>
            <div 
              className="order-status-badge"
              style={{ backgroundColor: statusColors[order.status] }}
            >
              {statusMessages[order.status]}
            </div>
          </div>

          <div className="order-items-preview">
            {order.items.slice(0, 3).map(item => (
              <span key={item.id} className="order-item-preview">
                {item.menuItem.name} × {item.quantity}
              </span>
            ))}
            {order.items.length > 3 && (
              <span className="order-more-items">
                +{order.items.length - 3} еще
              </span>
            )}
          </div>

          <div className="order-total-preview">
            Итого: <strong>{formatCurrency(order.totalPrice)}</strong>
          </div>
        </div>
      ))}
    </div>
  );
}

export default OrdersList;

