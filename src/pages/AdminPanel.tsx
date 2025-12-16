import { useState } from 'react';
import { MenuItem, Category, Table, Order } from '../types';
import { MenuService } from '../services/menuService';
import { TableService } from '../services/tableService';
import { OrderService } from '../services/orderService';
import MenuManagement from '../components/admin/MenuManagement';
import TablesManagement from '../components/admin/TablesManagement';
import OrdersHistory from '../components/admin/OrdersHistory';
import './AdminPanel.css';

type AdminTab = 'menu' | 'tables' | 'orders';

function AdminPanel() {
  const [activeTab, setActiveTab] = useState<AdminTab>('menu');

  return (
    <div className="admin-panel">
      <header className="admin-header">
        <h1>Панель администратора</h1>
      </header>

      <nav className="admin-nav">
        <button
          className={activeTab === 'menu' ? 'active' : ''}
          onClick={() => setActiveTab('menu')}
        >
          Меню
        </button>
        <button
          className={activeTab === 'tables' ? 'active' : ''}
          onClick={() => setActiveTab('tables')}
        >
          Столы
        </button>
        <button
          className={activeTab === 'orders' ? 'active' : ''}
          onClick={() => setActiveTab('orders')}
        >
          История заказов
        </button>
      </nav>

      <main className="admin-main">
        {activeTab === 'menu' && <MenuManagement />}
        {activeTab === 'tables' && <TablesManagement />}
        {activeTab === 'orders' && <OrdersHistory />}
      </main>
    </div>
  );
}

export default AdminPanel;

