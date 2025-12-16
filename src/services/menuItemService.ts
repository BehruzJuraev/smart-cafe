import { MenuItem } from '../types';
import { mockMenuItems } from '../mockData';

const STORAGE_KEY = 'smart_cafe_menu_items';

const loadMenuItemsFromStorage = (): MenuItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    } else {
      // Инициализация с мок данными при первом запуске
      saveMenuItemsToStorage(mockMenuItems);
      return mockMenuItems;
    }
  } catch (error) {
    console.error('Error loading menu items from storage:', error);
    return mockMenuItems;
  }
};

const saveMenuItemsToStorage = (items: MenuItem[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Error saving menu items to storage:', error);
  }
};

export class MenuItemService {
  static getMenuItems(): MenuItem[] {
    return loadMenuItemsFromStorage();
  }

  static getMenuItemById(id: number): MenuItem | undefined {
    return loadMenuItemsFromStorage().find(item => item.id === id);
  }

  static addMenuItem(item: Omit<MenuItem, 'id'>): MenuItem {
    const items = loadMenuItemsFromStorage();
    const newId = Math.max(...items.map(i => i.id), 0) + 1;
    const newItem: MenuItem = {
      ...item,
      id: newId,
    };
    items.push(newItem);
    saveMenuItemsToStorage(items);
    return newItem;
  }

  static updateMenuItem(id: number, updates: Partial<MenuItem>): MenuItem | null {
    const items = loadMenuItemsFromStorage();
    const index = items.findIndex(i => i.id === id);
    if (index === -1) return null;
    
    items[index] = { ...items[index], ...updates };
    saveMenuItemsToStorage(items);
    return items[index];
  }

  static deleteMenuItem(id: number): boolean {
    const items = loadMenuItemsFromStorage();
    const index = items.findIndex(i => i.id === id);
    if (index === -1) return false;
    
    items.splice(index, 1);
    saveMenuItemsToStorage(items);
    return true;
  }
}

