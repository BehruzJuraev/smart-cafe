import { Order, OrderStatus } from '../../types';
import { formatCurrency } from '../../utils/currency';
import './OrderCard.css';

interface OrderCardProps {
  order: Order;
  onStatusChange: (orderId: number, status: OrderStatus) => void;
}

const statusConfig: Record<OrderStatus, { label: string; color: string; nextStatus?: OrderStatus }> = {
  NEW: { label: 'Новый', color: '#4CAF50', nextStatus: 'COOKING' },
  COOKING: { label: 'Готовится', color: '#FF9800', nextStatus: 'READY' },
  READY: { label: 'Готов', color: '#2196F3', nextStatus: 'SERVED' },
  SERVED: { label: 'Выдан', color: '#9E9E9E' },
};

function OrderCard({ order, onStatusChange }: OrderCardProps) {
  const config = statusConfig[order.status];
  const canChangeStatus = order.status !== 'SERVED';

  const handleStatusChange = () => {
    if (config.nextStatus) {
      onStatusChange(order.id, config.nextStatus);
    }
  };

  return (
    <div className="order-card">
      <div className="order-card-header">
        <h2>Стол №{order.table.number}</h2>
        <div className="order-status-badge" style={{ backgroundColor: config.color }}>
          {config.label}
        </div>
      </div>

      <div className="order-items">
        {order.items.map(item => (
          <div key={item.id} className="order-item">
            <span className="item-quantity">{item.quantity}x</span>
            <span className="item-name">{item.menuItem.name}</span>
          </div>
        ))}
      </div>

      <div className="order-card-footer">
        <div className="order-total">
          Итого: <strong>{formatCurrency(order.totalPrice)}</strong>
        </div>
        {canChangeStatus && (
          <button
            className="status-change-btn"
            onClick={handleStatusChange}
            style={{ backgroundColor: config.nextStatus === 'READY' ? '#4CAF50' : '#FF9800' }}
          >
            {config.nextStatus === 'COOKING' && 'Начать готовить'}
            {config.nextStatus === 'READY' && 'Готово'}
            {config.nextStatus === 'SERVED' && 'Выдать'}
          </button>
        )}
      </div>

      <div className="order-time">
        {new Date(order.createdAt).toLocaleTimeString('ru-RU')}
      </div>
    </div>
  );
}

export default OrderCard;

