import { useState } from 'react';
import { MenuItem } from '../../types';
import { MenuService } from '../../services/menuService';
import { formatCurrency } from '../../utils/currency';
import './Menu.css';

interface MenuProps {
  onAddToCart: (menuItem: MenuItem) => void;
}

function Menu({ onAddToCart }: MenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const categories = MenuService.getCategories();
  const menuItems = selectedCategory
    ? MenuService.getMenuItemsByCategory(selectedCategory)
    : MenuService.getMenuItems();

  return (
    <div className="menu">
      <div className="menu-categories">
        <button
          className={`category-btn ${selectedCategory === null ? 'active' : ''}`}
          onClick={() => setSelectedCategory(null)}
        >
          Все
        </button>
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="menu-items">
        {menuItems.length === 0 ? (
          <div className="empty-state">Нет доступных блюд</div>
        ) : (
          menuItems.map(item => (
            <div key={item.id} className="menu-item">
              <div className="menu-item-image-container">
                {item.image ? (
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="menu-item-image"
                    onError={(e) => {
                      // Если фото не загрузилось, скрываем его
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="menu-item-image-placeholder">
                    <span>Нет фото</span>
                  </div>
                )}
              </div>
              <div className="menu-item-info">
                <h3>{item.name}</h3>
                {item.description && <p className="menu-item-description">{item.description}</p>}
                <p className="menu-item-price">{formatCurrency(item.price)}</p>
              </div>
              <button
                className="add-to-cart-btn"
                onClick={() => onAddToCart(item)}
              >
                Добавить
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Menu;

