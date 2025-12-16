import { useState } from 'react';
import { Category, MenuItem } from '../../types';
import { MenuService } from '../../services/menuService';
import { CategoryService } from '../../services/categoryService';
import { MenuItemService } from '../../services/menuItemService';
import { formatCurrency } from '../../utils/currency';
import './MenuManagement.css';

function MenuManagement() {
  const [categories, setCategories] = useState<Category[]>(CategoryService.getCategories());
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [showAddMenuItem, setShowAddMenuItem] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryDescription, setNewCategoryDescription] = useState('');
  
  // Поля для формы добавления/редактирования блюда
  const [menuItemName, setMenuItemName] = useState('');
  const [menuItemDescription, setMenuItemDescription] = useState('');
  const [menuItemPrice, setMenuItemPrice] = useState('');
  const [menuItemCategoryId, setMenuItemCategoryId] = useState<number>(categories[0]?.id || 1);
  const [menuItemAvailable, setMenuItemAvailable] = useState(true);
  const [menuItemImage, setMenuItemImage] = useState('');
  
  // В админке показываем все блюда, включая недоступные
  const allMenuItems = MenuItemService.getMenuItems();
  const menuItems = selectedCategory
    ? allMenuItems.filter(item => item.categoryId === selectedCategory)
    : allMenuItems;

  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      const maxOrder = Math.max(...categories.map(c => c.order), 0);
      CategoryService.addCategory({
        name: newCategoryName.trim(),
        description: newCategoryDescription.trim() || undefined,
        order: maxOrder + 1,
      });
      setCategories(CategoryService.getCategories());
      setNewCategoryName('');
      setNewCategoryDescription('');
      setShowAddCategory(false);
    }
  };

  const handleDeleteCategory = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить эту категорию?')) {
      CategoryService.deleteCategory(id);
      setCategories(CategoryService.getCategories());
      if (selectedCategory === id) {
        setSelectedCategory(null);
      }
    }
  };

  const handleDeleteMenuItem = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить это блюдо?')) {
      MenuItemService.deleteMenuItem(id);
      window.location.reload(); // Перезагружаем для обновления списка
    }
  };

  const handleEditMenuItem = (item: MenuItem) => {
    setEditingItem(item);
    setMenuItemName(item.name);
    setMenuItemDescription(item.description || '');
    setMenuItemPrice(item.price.toString());
    setMenuItemCategoryId(item.categoryId);
    setMenuItemAvailable(item.available);
    setMenuItemImage(item.image || '');
    setShowAddMenuItem(true);
  };

  const handleAddMenuItem = () => {
    if (menuItemName.trim() && menuItemPrice) {
      const price = parseFloat(menuItemPrice);
      if (!isNaN(price) && price > 0) {
        MenuItemService.addMenuItem({
          name: menuItemName.trim(),
          description: menuItemDescription.trim() || undefined,
          price: price,
          categoryId: menuItemCategoryId,
          available: menuItemAvailable,
          image: menuItemImage.trim() || undefined,
        });
        // Обновляем список
        window.location.reload();
      } else {
        alert('Введите корректную цену');
      }
    } else {
      alert('Заполните все обязательные поля');
    }
  };

  const handleUpdateMenuItem = () => {
    if (editingItem && menuItemName.trim() && menuItemPrice) {
      const price = parseFloat(menuItemPrice);
      if (!isNaN(price) && price > 0) {
        MenuItemService.updateMenuItem(editingItem.id, {
          name: menuItemName.trim(),
          description: menuItemDescription.trim() || undefined,
          price: price,
          categoryId: menuItemCategoryId,
          available: menuItemAvailable,
          image: menuItemImage.trim() || undefined,
        });
        // Обновляем список
        window.location.reload();
      } else {
        alert('Введите корректную цену');
      }
    } else {
      alert('Заполните все обязательные поля');
    }
  };

  const handleCloseMenuItemModal = () => {
    setShowAddMenuItem(false);
    setEditingItem(null);
    setMenuItemName('');
    setMenuItemDescription('');
    setMenuItemPrice('');
    setMenuItemCategoryId(categories[0]?.id || 1);
    setMenuItemAvailable(true);
    setMenuItemImage('');
  };

  return (
    <div className="menu-management">
      <div className="management-header">
        <h2>Управление меню</h2>
        <div className="header-buttons">
          <button className="add-btn" onClick={() => setShowAddCategory(true)}>
            + Добавить категорию
          </button>
          <button className="add-btn" onClick={() => setShowAddMenuItem(true)}>
            + Добавить блюдо
          </button>
        </div>
      </div>

      {showAddCategory && (
        <div className="modal-overlay" onClick={() => setShowAddCategory(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Добавить категорию</h3>
            <input
              type="text"
              placeholder="Название категории"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              className="modal-input"
            />
            <textarea
              placeholder="Описание (необязательно)"
              value={newCategoryDescription}
              onChange={(e) => setNewCategoryDescription(e.target.value)}
              className="modal-textarea"
            />
            <div className="modal-actions">
              <button onClick={handleAddCategory} className="save-btn">Сохранить</button>
              <button onClick={() => setShowAddCategory(false)} className="cancel-btn">Отмена</button>
            </div>
          </div>
        </div>
      )}

      {showAddMenuItem && (
        <div className="modal-overlay" onClick={handleCloseMenuItemModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{editingItem ? 'Редактировать блюдо' : 'Добавить блюдо'}</h3>
            <input
              type="text"
              placeholder="Название блюда *"
              value={menuItemName}
              onChange={(e) => setMenuItemName(e.target.value)}
              className="modal-input"
            />
            <textarea
              placeholder="Описание (необязательно)"
              value={menuItemDescription}
              onChange={(e) => setMenuItemDescription(e.target.value)}
              className="modal-textarea"
            />
            <input
              type="number"
              placeholder="Цена (смн.) *"
              value={menuItemPrice}
              onChange={(e) => setMenuItemPrice(e.target.value)}
              className="modal-input"
              min="0"
              step="0.01"
            />
            <select
              value={menuItemCategoryId}
              onChange={(e) => setMenuItemCategoryId(parseInt(e.target.value))}
              className="modal-input"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Путь к фото (например: /images/menu-items/1.jpg)"
              value={menuItemImage}
              onChange={(e) => setMenuItemImage(e.target.value)}
              className="modal-input"
            />
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={menuItemAvailable}
                onChange={(e) => setMenuItemAvailable(e.target.checked)}
              />
              <span>В наличии</span>
            </label>
            <div className="modal-actions">
              <button 
                onClick={editingItem ? handleUpdateMenuItem : handleAddMenuItem} 
                className="save-btn"
              >
                {editingItem ? 'Сохранить изменения' : 'Добавить'}
              </button>
              <button onClick={handleCloseMenuItemModal} className="cancel-btn">Отмена</button>
            </div>
          </div>
        </div>
      )}

      <div className="categories-section">
        <h3>Категории</h3>
        <div className="categories-list">
          <button
            className={`category-item ${selectedCategory === null ? 'active' : ''}`}
            onClick={() => setSelectedCategory(null)}
          >
            Все категории
          </button>
          {categories.map(category => (
            <div key={category.id} className="category-item-wrapper">
              <button
                className={`category-item ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
              <button
                className="delete-category-btn"
                onClick={() => handleDeleteCategory(category.id)}
                title="Удалить категорию"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="menu-items-section">
        <h3>Блюда {selectedCategory && `(${categories.find(c => c.id === selectedCategory)?.name})`}</h3>
        <div className="menu-items-grid">
          {menuItems.map(item => (
            <div key={item.id} className="menu-item-card">
              <div className="menu-item-info">
                <h4>{item.name}</h4>
                {item.description && <p>{item.description}</p>}
                <div className="menu-item-meta">
                  <span className="price">{formatCurrency(item.price)}</span>
                  <span className={`availability ${item.available ? 'available' : 'unavailable'}`}>
                    {item.available ? 'В наличии' : 'Нет в наличии'}
                  </span>
                </div>
              </div>
              <div className="menu-item-actions">
                <button className="edit-btn" onClick={() => handleEditMenuItem(item)}>Редактировать</button>
                <button className="delete-btn" onClick={() => handleDeleteMenuItem(item.id)}>Удалить</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MenuManagement;

