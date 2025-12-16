import { Category, MenuItem } from '../types';
import { CategoryService } from './categoryService';
import { MenuItemService } from './menuItemService';

export class MenuService {
  static getCategories(): Category[] {
    return [...CategoryService.getCategories()].sort((a, b) => a.order - b.order);
  }

  static getMenuItems(): MenuItem[] {
    return MenuItemService.getMenuItems().filter(item => item.available);
  }

  static getMenuItemsByCategory(categoryId: number): MenuItem[] {
    return MenuItemService.getMenuItems().filter(item => item.categoryId === categoryId && item.available);
  }

  static getMenuItemById(id: number): MenuItem | undefined {
    return MenuItemService.getMenuItemById(id);
  }
}

