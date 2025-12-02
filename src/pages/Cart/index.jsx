import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import "./style.css";

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce((total, item) => {
    const priceNum = parseFloat(item.price.replace("$", ""));
    return total + priceNum * (item.quantity || 1);
  }, 0);

  if (cartItems.length === 0)
    return (
      <div className="cart-container">
        <div className="cart-empty glass">
          <h2>Your cart is empty!</h2>
        </div>
      </div>
    );

  return (
    <div className="cart-container">
      <h1 className="cart-title">Your Cart</h1>
      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item glass">
            <img src={`https://picsum.photos/100?${item.id}`} alt={item.name} />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p>Price: {item.price}</p>
              <div className="quantity-control">
                <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                <span>{item.quantity || 1}</span>
                <button onClick={() => updateQuantity(item.id, 1)}>+</button>
              </div>
            </div>
            <button className="btn-remove" onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        ))}
      </div>
      <div className="cart-summary glass">
        <h2>Total: ${totalPrice}</h2>
        <button className="btn-primary" onClick={clearCart}>Checkout</button>
      </div>
    </div>
  );
}
