import { CartItem } from '../../types';
import { formatCurrency } from '../../utils/currency';
import './Cart.css';

interface CartProps {
  cart: CartItem[];
  onUpdateQuantity: (menuItemId: number, quantity: number) => void;
  onCheckout: () => void;
}

function Cart({ cart, onUpdateQuantity, onCheckout }: CartProps) {
  const total = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <p>Ваша корзина пуста</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.menuItem.id} className="cart-item">
            <div className="cart-item-info">
              <h4>{item.menuItem.name}</h4>
              <p className="cart-item-price">{formatCurrency(item.menuItem.price)}</p>
            </div>
            <div className="cart-item-controls">
              <button
                className="quantity-btn"
                onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity - 1)}
              >
                −
              </button>
              <span className="quantity">{item.quantity}</span>
              <button
                className="quantity-btn"
                onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
            <div className="cart-item-total">
              {formatCurrency(item.menuItem.price * item.quantity)}
            </div>
          </div>
        ))}
      </div>

      <div className="cart-footer">
        <div className="cart-total">
          <span>Итого:</span>
          <span className="total-price">{formatCurrency(total)}</span>
        </div>
        <button className="checkout-btn" onClick={onCheckout}>
          Оформить заказ
        </button>
      </div>
    </div>
  );
}

export default Cart;

