import { Restaurant, Table, Category, MenuItem, Order, OrderStatus } from './types';

export const mockRestaurant: Restaurant = {
  id: 1,
  name: 'Sultanbey',
  description: 'Добро пожаловать в наше уютное кафе!',
};

export const mockTables: Table[] = [
  { id: 1, number: 1, qrCode: 'table-1-qr' },
  { id: 2, number: 2, qrCode: 'table-2-qr' },
  { id: 3, number: 3, qrCode: 'table-3-qr' },
  { id: 4, number: 4, qrCode: 'table-4-qr' },
  { id: 5, number: 5, qrCode: 'table-5-qr' },
];

export const mockCategories: Category[] = [
  { id: 1, name: 'Турецкий завтрак', description: 'Традиционные турецкие завтраки', order: 1 },
  { id: 2, name: 'Супы', description: 'Горячие супы', order: 2 },
  { id: 3, name: 'Салаты', description: 'Свежие салаты', order: 3 },
  { id: 4, name: 'Пиде', description: 'Легкие закуски', order: 4 },
  { id: 5, name: 'Пицца', description: 'Турецкая пицца', order: 5 },
  { id: 6, name: 'Лахмаджун', description: 'Мясные блюда', order: 6 },
];

export const mockMenuItems: MenuItem[] = [
  // Турецкий завтрак (Категория 1)
  { id: 1, name: 'Шоколадные блинчики', description: '100гр', price: 21, categoryId: 1, image: '/images/menu-items/1.jpg', available: true },
  { id: 2, name: 'Блинчики', description: '400гр', price: 18, categoryId: 1, image: '/images/menu-items/2.jpg', available: true },
  { id: 3, name: 'Сырное гезлеме', description: '100гр', price: 19, categoryId: 1, image: '/images/menu-items/3.jpg', available: true },
  { id: 4, name: 'Фаршированное гезлеме', description: '100гр', price: 22, categoryId: 1, image: '/images/menu-items/4.jpg', available: true },
  { id: 5, name: 'Картофельное гезлеме', description: '100гр', price: 18, categoryId: 1, image: '/images/menu-items/5.jpg', available: true },
  { id: 6, name: 'Завтрак для двоих', description: '650гр', price: 78, categoryId: 1, image: '/images/menu-items/6.jpg', available: true },
  { id: 7, name: 'Яйца с тушеным мясом', description: '160гр', price: 36, categoryId: 1, image: '/images/menu-items/7.jpg', available: true },
  { id: 8, name: 'Завтрак для одного', description: '400гр', price: 48, categoryId: 1, image: '/images/menu-items/8.jpg', available: true },
  { id: 9, name: 'Сырная тарелка', description: '120гр', price: 31, categoryId: 1, image: '/images/menu-items/9.jpg', available: true },
  { id: 10, name: 'Султанбей микс амлет', description: '120гр', price: 31, categoryId: 1, image: '/images/menu-items/10.jpg', available: true },
  { id: 11, name: 'Сырный амлет', description: '120гр', price: 19, categoryId: 1, image: '/images/menu-items/11.jpg', available: true },
  { id: 12, name: 'Менемен', description: '120гр', price: 19, categoryId: 1, image: '/images/menu-items/12.jpg', available: true },
  { id: 13, name: 'Яйцо с колбасой', description: '120гр', price: 22, categoryId: 1, image: '/images/menu-items/13.jpg', available: true },
  { id: 14, name: 'Глазунья', description: '120гр', price: 16, categoryId: 1, image: '/images/menu-items/14.jpg', available: true },

  // Супы (Категория 2)
  { id: 15, name: 'Мерджимек', description: '200гр', price: 14, categoryId: 2, image: '/images/menu-items/201.jpg', available: true },
  { id: 16, name: 'Суп дня', description: '200гр', price: 14, categoryId: 2, image: '/images/menu-items/202.jpg', available: true },
  { id: 17, name: 'Эзогелин', description: '200гр', price: 14, categoryId: 2, image: '/images/menu-items/203.jpg', available: true },

  // Салаты (Категория 3)
  { id: 18, name: 'Мясной', description: '230гр', price: 27, categoryId: 6, image: '/images/menu-items/608.jpg', available: true },
  { id: 19, name: 'Мясной', description: '230гр', price: 27, categoryId: 6, image: '/images/menu-items/608.jpg', available: true },
  { id: 20, name: 'Яблочный джаджик', description: '220гр', price: 20, categoryId: 6, image: '/images/menu-items/605.jpg', available: true },
  { id: 21, name: 'Султанбей нурани', description: '220гр', price: 25, categoryId: 6, image: '/images/menu-items/606.jpg', available: true },
  { id: 22, name: 'Греческий', description: '300гр', price: 25, categoryId: 6, image: '/images/menu-items/607.jpg', available: true },
  { id: 23, name: 'Черкес', description: '200гр', price: 28, categoryId: 3, image: '/images/menu-items/301.jpg', available: true },
  { id: 24, name: 'Венегрет', description: '220гр', price: 24, categoryId: 3, image: '/images/menu-items/302.jpg', available: true },
  { id: 25, name: 'Тайский салат', description: '320гр', price: 31, categoryId: 3, image: '/images/menu-items/303.jpg', available: true },
  { id: 26, name: 'Оливье', description: '160гр', price: 21, categoryId: 4, image: '/images/menu-items/401.jpg', available: true },
  { id: 27, name: 'Хумус', description: '150гр', price: 24, categoryId: 4, image: '/images/menu-items/402.jpg', available: true },

  // Пиде (Категория 4)
  { id: 28, name: 'Куриное пиде', description: '380гр', price: 40, categoryId: 5, image: '/images/menu-items/501.jpg', available: true },
  { id: 29, name: 'Пиде с колбасой и яйцами', description: '380гр', price: 48, categoryId: 5, image: '/images/menu-items/502.jpg', available: true },
  { id: 30, name: 'Пиде с колбасой и сыром', description: '380гр', price: 45, categoryId: 5, image: '/images/menu-items/503.jpg', available: true },
  { id: 31, name: 'Пиде с фаршем', description: '380гр', price: 43, categoryId: 5, image: '/images/menu-items/504.jpg', available: true },

  // Пицца (Категория 5)
  { id: 32, name: 'Ассорти', description: '465гр', price: 58, categoryId: 5, image: '/images/menu-items/505.jpg', available: true },
  { id: 33, name: 'Маргарита', description: '390гр', price: 44, categoryId: 5, image: '/images/menu-items/506.jpg', available: true },
  { id: 34, name: 'Пицца с сосисками', description: '415гр', price: 47, categoryId: 5, image: '/images/menu-items/507.jpg', available: true },
  { id: 35, name: 'Доннер', description: '415гр', price: 59, categoryId: 6, image: '/images/menu-items/601.jpg', available: true },

  // Лахмаджун (Категория 6)
  { id: 36, name: 'Антеп', description: '210гр', price: 17, categoryId: 6, image: '/images/menu-items/602.jpg', available: true },
  { id: 37, name: 'Вегетарианский', description: '210гр', price: 12, categoryId: 6, image: '/images/menu-items/603.jpg', available: true },
  { id: 38, name: 'Султанбей', description: '420гр', price: 36, categoryId: 6, image: '/images/menu-items/604.jpg', available: true },
];

// Хранилище заказов с использованием localStorage
const STORAGE_KEY = 'smart_cafe_orders';
const STORAGE_NEXT_ID_KEY = 'smart_cafe_next_order_id';

// Загрузка заказов из localStorage
const loadOrdersFromStorage = (): Order[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Восстанавливаем связи с table и menuItem
      return parsed.map((order: any) => ({
        ...order,
        table: mockTables.find(t => t.id === order.tableId) || mockTables[0],
        items: order.items.map((item: any) => ({
          ...item,
          menuItem: mockMenuItems.find(m => m.id === item.menuItemId) || mockMenuItems[0],
        })),
      }));
    }
  } catch (error) {
    console.error('Error loading orders from storage:', error);
  }
  return [];
};

// Сохранение заказов в localStorage
const saveOrdersToStorage = (orders: Order[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch (error) {
    console.error('Error saving orders to storage:', error);
  }
};

// Загрузка следующего ID заказа
const loadNextOrderId = (): number => {
  try {
    const stored = localStorage.getItem(STORAGE_NEXT_ID_KEY);
    if (stored) {
      return parseInt(stored, 10);
    }
  } catch (error) {
    console.error('Error loading next order ID:', error);
  }
  return 1;
};

// Сохранение следующего ID заказа
const saveNextOrderId = (id: number) => {
  try {
    localStorage.setItem(STORAGE_NEXT_ID_KEY, id.toString());
  } catch (error) {
    console.error('Error saving next order ID:', error);
  }
};

let ordersStorage: Order[] = loadOrdersFromStorage();
let nextOrderId = loadNextOrderId();

export const getOrders = (): Order[] => {
  ordersStorage = loadOrdersFromStorage();
  return [...ordersStorage];
};

export const getOrdersByStatus = (status: string): Order[] => {
  ordersStorage = loadOrdersFromStorage();
  return ordersStorage.filter(order => order.status === status);
};

export const getOrderById = (id: number): Order | undefined => {
  ordersStorage = loadOrdersFromStorage();
  return ordersStorage.find(order => order.id === id);
};

export const createOrder = (tableId: number, items: Array<{ menuItemId: number; quantity: number }>): Order => {
  const table = mockTables.find(t => t.id === tableId);
  if (!table) {
    throw new Error('Table not found');
  }

  const orderItems = items.map((item, index) => {
    const menuItem = mockMenuItems.find(m => m.id === item.menuItemId);
    if (!menuItem) {
      throw new Error(`MenuItem ${item.menuItemId} not found`);
    }
    return {
      id: index + 1,
      menuItemId: item.menuItemId,
      menuItem,
      quantity: item.quantity,
      price: menuItem.price,
    };
  });

  const totalPrice = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order: Order = {
    id: nextOrderId++,
    tableId,
    table,
    status: 'NEW',
    items: orderItems,
    totalPrice,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  ordersStorage.push(order);
  saveOrdersToStorage(ordersStorage);
  saveNextOrderId(nextOrderId);
  return order;
};

export const updateOrderStatus = (orderId: number, status: OrderStatus): Order | null => {
  ordersStorage = loadOrdersFromStorage();
  const order = ordersStorage.find(o => o.id === orderId);
  if (!order) {
    return null;
  }

  order.status = status;
  order.updatedAt = new Date().toISOString();
  saveOrdersToStorage(ordersStorage);
  return order;
};

export const getOrdersByTableId = (tableId: number): Order[] => {
  ordersStorage = loadOrdersFromStorage();
  return ordersStorage.filter(order => order.tableId === tableId);
};

export const deleteOrdersByTableId = (tableId: number): void => {
  ordersStorage = loadOrdersFromStorage();
  ordersStorage = ordersStorage.filter(order => order.tableId !== tableId);
  saveOrdersToStorage(ordersStorage);
};