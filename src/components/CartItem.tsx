import React from 'react';
import { CartItem as CartItemType } from '../types';

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
}

const CartItem: React.FC<CartItemProps> = ({ item, onUpdateQuantity, onRemoveItem }) => {
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= item.product.stock) {
      onUpdateQuantity(item.product.id, newQuantity);
    }
  };

  return (
    <div className="cart-item">
      <div className="cart-item-info">
        <h4 className="cart-item-name">{item.product.name}</h4>
        <p className="cart-item-category">{item.product.category}</p>
        <div className="cart-item-price">₹{item.product.price}</div>
      </div>
      
      <div className="cart-item-controls">
        <div className="quantity-controls">
          <button 
            className="quantity-btn"
            onClick={() => handleQuantityChange(item.quantity - 1)}
            disabled={item.quantity <= 1}
          >
            -
          </button>
          <span className="quantity-display">{item.quantity}</span>
          <button 
            className="quantity-btn"
            onClick={() => handleQuantityChange(item.quantity + 1)}
            disabled={item.quantity >= item.product.stock}
          >
            +
          </button>
        </div>
        
        <div className="cart-item-subtotal">
          ₹{item.subtotal}
        </div>
        
        <button 
          className="remove-item-btn"
          onClick={() => onRemoveItem(item.product.id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default CartItem;

