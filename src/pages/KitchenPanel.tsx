import { useState, useEffect } from 'react';
import { Order, OrderStatus } from '../types';
import { OrderService } from '../services/orderService';
import OrderCard from '../components/kitchen/OrderCard';
import './KitchenPanel.css';

function KitchenPanel() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<OrderStatus | 'ALL'>('ALL');

  useEffect(() => {
    const loadOrders = () => {
      if (filter === 'ALL') {
        setOrders(OrderService.getAllOrders());
      } else {
        setOrders(OrderService.getOrdersByStatus(filter));
      }
    };

    loadOrders();
    const interval = setInterval(loadOrders, 2000);
    return () => clearInterval(interval);
  }, [filter]);

  const handleStatusChange = (orderId: number, newStatus: OrderStatus) => {
    OrderService.updateOrderStatus(orderId, newStatus);
    const updatedOrders = filter === 'ALL'
      ? OrderService.getAllOrders()
      : OrderService.getOrdersByStatus(filter);
    setOrders(updatedOrders);
  };

  const activeOrders = orders.filter(order => 
    order.status === 'NEW' || order.status === 'COOKING' || order.status === 'READY'
  );

  return (
    <div className="kitchen-panel">
      <header className="kitchen-header">
        <h1>Панель кухни</h1>
        <div className="kitchen-stats">
          <div className="stat">
            <span className="stat-label">Новых:</span>
            <span className="stat-value">{orders.filter(o => o.status === 'NEW').length}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Готовятся:</span>
            <span className="stat-value">{orders.filter(o => o.status === 'COOKING').length}</span>
          </div>
          <div className="stat">
            <span className="stat-label">Готовы:</span>
            <span className="stat-value">{orders.filter(o => o.status === 'READY').length}</span>
          </div>
        </div>
      </header>

      <nav className="kitchen-filters">
        <button
          className={filter === 'ALL' ? 'active' : ''}
          onClick={() => setFilter('ALL')}
        >
          Все
        </button>
        <button
          className={filter === 'NEW' ? 'active' : ''}
          onClick={() => setFilter('NEW')}
        >
          Новые ({orders.filter(o => o.status === 'NEW').length})
        </button>
        <button
          className={filter === 'COOKING' ? 'active' : ''}
          onClick={() => setFilter('COOKING')}
        >
          Готовятся ({orders.filter(o => o.status === 'COOKING').length})
        </button>
        <button
          className={filter === 'READY' ? 'active' : ''}
          onClick={() => setFilter('READY')}
        >
          Готовы ({orders.filter(o => o.status === 'READY').length})
        </button>
      </nav>

      <main className="kitchen-main">
        {activeOrders.length === 0 ? (
          <div className="empty-state">
            <p>Нет активных заказов</p>
          </div>
        ) : (
          <div className="orders-grid">
            {activeOrders.map(order => (
              <OrderCard
                key={order.id}
                order={order}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default KitchenPanel;

