import { Table } from '../types';
import { mockTables } from '../mockData';

const STORAGE_KEY = 'smart_cafe_tables';

const loadTablesFromStorage = (): Table[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    } else {
      // Инициализация с мок данными при первом запуске
      saveTablesToStorage(mockTables);
      return mockTables;
    }
  } catch (error) {
    console.error('Error loading tables from storage:', error);
    return mockTables;
  }
};

const saveTablesToStorage = (tables: Table[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tables));
  } catch (error) {
    console.error('Error saving tables to storage:', error);
  }
};

export class TableService {
  static getTables(): Table[] {
    return loadTablesFromStorage();
  }

  static getTableById(id: number): Table | undefined {
    return loadTablesFromStorage().find(table => table.id === id);
  }

  static getTableByQrCode(qrCode: string): Table | undefined {
    return loadTablesFromStorage().find(table => table.qrCode === qrCode);
  }

  static addTable(table: Omit<Table, 'id'>): Table {
    const tables = loadTablesFromStorage();
    const newId = Math.max(...tables.map(t => t.id), 0) + 1;
    const newTable: Table = {
      ...table,
      id: newId,
    };
    tables.push(newTable);
    saveTablesToStorage(tables);
    return newTable;
  }

  static updateTable(id: number, updates: Partial<Table>): Table | null {
    const tables = loadTablesFromStorage();
    const index = tables.findIndex(t => t.id === id);
    if (index === -1) return null;
    
    tables[index] = { ...tables[index], ...updates };
    saveTablesToStorage(tables);
    return tables[index];
  }

  static deleteTable(id: number): boolean {
    const tables = loadTablesFromStorage();
    const index = tables.findIndex(t => t.id === id);
    if (index === -1) return false;
    
    tables.splice(index, 1);
    saveTablesToStorage(tables);
    return true;
  }
}
