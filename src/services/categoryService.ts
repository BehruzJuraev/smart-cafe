import { Category } from '../types';
import { mockCategories } from '../mockData';

const STORAGE_KEY = 'smart_cafe_categories';

const loadCategoriesFromStorage = (): Category[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    } else {
      // Инициализация с мок данными при первом запуске
      saveCategoriesToStorage(mockCategories);
      return mockCategories;
    }
  } catch (error) {
    console.error('Error loading categories from storage:', error);
    return mockCategories;
  }
};

const saveCategoriesToStorage = (categories: Category[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  } catch (error) {
    console.error('Error saving categories to storage:', error);
  }
};

export class CategoryService {
  static getCategories(): Category[] {
    return loadCategoriesFromStorage();
  }

  static addCategory(category: Omit<Category, 'id'>): Category {
    const categories = loadCategoriesFromStorage();
    const newId = Math.max(...categories.map(c => c.id), 0) + 1;
    const newCategory: Category = {
      ...category,
      id: newId,
    };
    categories.push(newCategory);
    saveCategoriesToStorage(categories);
    return newCategory;
  }

  static updateCategory(id: number, updates: Partial<Category>): Category | null {
    const categories = loadCategoriesFromStorage();
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) return null;
    
    categories[index] = { ...categories[index], ...updates };
    saveCategoriesToStorage(categories);
    return categories[index];
  }

  static deleteCategory(id: number): boolean {
    const categories = loadCategoriesFromStorage();
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) return false;
    
    categories.splice(index, 1);
    saveCategoriesToStorage(categories);
    return true;
  }
}

