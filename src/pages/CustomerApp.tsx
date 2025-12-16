import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Menu from '../components/customer/Menu';
import Cart from '../components/customer/Cart';
import OrderStatus from '../components/customer/OrderStatus';
import OrdersList from '../components/customer/OrdersList';
import { CartItem } from '../types';
import { OrderService } from '../services/orderService';
import { TableService } from '../services/tableService';
import { mockRestaurant } from '../mockData';
import { initTelegramWebApp } from '../utils/telegram';
import './CustomerApp.css';

function CustomerApp() {
  const [searchParams] = useSearchParams();
  const tableIdParam = searchParams.get('table');
  const tableId = tableIdParam ? parseInt(tableIdParam) : 1;

  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentOrder, setCurrentOrder] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'menu' | 'cart' | 'orders' | 'order'>('menu');

  useEffect(() => {
    // Инициализация Telegram WebApp (если запущено в Telegram)
    try {
      initTelegramWebApp();
    } catch (error) {
      console.warn('Telegram WebApp initialization failed:', error);
    }

    // Не переключаем автоматически вкладку при загрузке страницы
    // Пользователь остается на той же вкладке, где был
  }, [tableId]);

  useEffect(() => {
    // Polling для обновления статуса заказа
    if (currentOrder && activeTab === 'order') {
      const interval = setInterval(() => {
        const order = OrderService.getOrderById(currentOrder);
        if (order) {
          setCurrentOrder(order.id);
          // Не переключаем автоматически на меню для SERVED заказов
          // Пользователь может сам вернуться в меню
        } else {
          // Если заказ удален, возвращаемся в меню
          setCurrentOrder(null);
          setActiveTab('menu');
        }
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [currentOrder, activeTab]);

  const handleAddToCart = (menuItem: CartItem['menuItem']) => {
    setCart(prev => {
      const existing = prev.find(item => item.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map(item =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { menuItem, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (menuItemId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.menuItem.id !== menuItemId));
    } else {
      setCart(prev =>
        prev.map(item =>
          item.menuItem.id === menuItemId ? { ...item, quantity } : item
        )
      );
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    const orderItems = cart.map(item => ({
      menuItemId: item.menuItem.id,
      quantity: item.quantity,
    }));

    const order = OrderService.createOrder(tableId, orderItems);
    setCurrentOrder(order.id);
    setCart([]);
    setActiveTab('order');
  };

  const table = TableService.getTableById(tableId);

  return (
    <div className="customer-app">
      <header className="customer-header">
        <h1>{mockRestaurant.name}</h1>
        {table && <p className="table-info">Стол №{table.number}</p>}
      </header>

      <main className="customer-main">
        {activeTab === 'menu' && (
          <Menu onAddToCart={handleAddToCart} />
        )}
        {activeTab === 'cart' && (
          <Cart
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onCheckout={handleCheckout}
          />
        )}
        {activeTab === 'orders' && (
          <OrdersList 
            tableId={tableId} 
            onOrderSelect={(orderId) => {
              setCurrentOrder(orderId);
              setActiveTab('order');
            }}
          />
        )}
        {currentOrder && activeTab === 'order' && (
          <OrderStatus orderId={currentOrder} />
        )}
      </main>

      <nav className="customer-nav">
        <button
          className={activeTab === 'menu' ? 'active' : ''}
          onClick={() => setActiveTab('menu')}
        >
          <span className="nav-icon">🍽️</span>
          <span className="nav-label">Меню</span>
        </button>
        <button
          className={activeTab === 'cart' ? 'active' : ''}
          onClick={() => setActiveTab('cart')}
        >
          <span className="nav-icon">🛒</span>
          <span className="nav-label">
            Корзина {cart.length > 0 && <span className="nav-badge">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>}
          </span>
        </button>
        <button
          className={activeTab === 'orders' ? 'active' : ''}
          onClick={() => setActiveTab('orders')}
        >
          <span className="nav-icon">📋</span>
          <span className="nav-label">Мои заказы</span>
        </button>
        {currentOrder && (
          <button
            className={activeTab === 'order' ? 'active' : ''}
            onClick={() => setActiveTab('order')}
          >
            <span className="nav-icon">📦</span>
            <span className="nav-label">Заказ</span>
          </button>
        )}
      </nav>
    </div>
  );
}

export default CustomerApp;

