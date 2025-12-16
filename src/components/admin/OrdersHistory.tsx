import { useState, useEffect } from 'react';
import { Order } from '../../types';
import { OrderService } from '../../services/orderService';
import { TableService } from '../../services/tableService';
import { formatCurrency } from '../../utils/currency';
import './OrdersHistory.css';

function OrdersHistory() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);
  const [showClearModal, setShowClearModal] = useState(false);

  useEffect(() => {
    const loadOrders = () => {
      setOrders(OrderService.getAllOrders().sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ));
    };
    loadOrders();
    const interval = setInterval(loadOrders, 5000);
    return () => clearInterval(interval);
  }, []);

  const statusColors: Record<Order['status'], string> = {
    NEW: '#4CAF50',
    COOKING: '#FF9800',
    READY: '#2196F3',
    SERVED: '#9E9E9E',
  };

  const statusLabels: Record<Order['status'], string> = {
    NEW: 'Новый',
    COOKING: 'Готовится',
    READY: 'Готов',
    SERVED: 'Выдан',
  };

  const tables = TableService.getTables();
  const filteredOrders = selectedTableId
    ? orders.filter(order => order.tableId === selectedTableId)
    : orders;

  const handleClearTableHistory = (tableId: number) => {
    if (window.confirm(`Вы уверены, что хотите удалить всю историю заказов для стола №${tableId}?`)) {
      OrderService.deleteOrdersByTableId(tableId);
      setOrders(OrderService.getAllOrders().sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ));
      setSelectedTableId(null);
    }
  };

  return (
    <div className="orders-history">
      <div className="management-header">
        <h2>История заказов</h2>
        <div className="orders-count">
          Всего заказов: {filteredOrders.length}
        </div>
      </div>

      <div className="table-filter-section">
        <label>Фильтр по столу:</label>
        <select
          value={selectedTableId || ''}
          onChange={(e) => setSelectedTableId(e.target.value ? parseInt(e.target.value) : null)}
          className="table-select"
        >
          <option value="">Все столы</option>
          {tables.map(table => (
            <option key={table.id} value={table.id}>
              Стол №{table.number}
            </option>
          ))}
        </select>
        {selectedTableId && (
          <button
            className="clear-table-btn"
            onClick={() => handleClearTableHistory(selectedTableId)}
          >
            Очистить историю стола №{tables.find(t => t.id === selectedTableId)?.number}
          </button>
        )}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="empty-state">
          <p>Заказов пока нет</p>
        </div>
      ) : (
        <div className="orders-list">
          {filteredOrders.map(order => (
            <div key={order.id} className="order-history-card">
              <div className="order-header">
                <div>
                  <h3>Заказ №{order.id}</h3>
                  <p className="order-meta">
                    Стол №{order.table.number} • {new Date(order.createdAt).toLocaleString('ru-RU')}
                  </p>
                </div>
                <div 
                  className="status-badge"
                  style={{ backgroundColor: statusColors[order.status] }}
                >
                  {statusLabels[order.status]}
                </div>
              </div>

              <div className="order-items-list">
                {order.items.map(item => (
                  <div key={item.id} className="order-item-row">
                    <span>{item.menuItem.name} × {item.quantity}</span>
                    <span>{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="order-footer">
                <div className="order-total">
                  Итого: <strong>{formatCurrency(order.totalPrice)}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersHistory;

