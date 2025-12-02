import React from "react";
import "./style.css";

export default function CartItem({ item, onRemove, onUpdate }) {
  const { id, title, price, image, quantity } = item;

  const dec = () => onUpdate(id, Math.max(1, quantity - 1));
  const inc = () => onUpdate(id, quantity + 1);

  return (
    <div className="cart-item glass">
      <div className="cart-item-left">
        <img src={image} alt={title} className="cart-item-image" />
      </div>

      <div className="cart-item-body">
        <h4 className="cart-item-title">{title}</h4>
        <p className="cart-item-price">${price}</p>

        <div className="cart-item-controls">
          <div className="qty-controls">
            <button className="qty-btn" onClick={dec}>-</button>
            <span className="qty-value">{quantity}</span>
            <button className="qty-btn" onClick={inc}>+</button>
          </div>

          <button className="remove-btn" onClick={() => onRemove(id)}>Remove</button>
        </div>
      </div>

      <div className="cart-item-right">
        <p className="line-total">${(price * quantity).toFixed(2)}</p>
      </div>
    </div>
  );
}
