import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import "./style.css";
import { CartContext } from "../../context/CartContext";

export default function Navbar() {
  const [cartOpen, setCartOpen] = useState(false);
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);

  const toggleCart = () => setCartOpen(!cartOpen);

  return (
    <>
      <nav className="navbar glass">
        <div className="navbar-logo">
          <Link to="/">MyShop</Link>
        </div>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li>
            <button className="cart-button" onClick={toggleCart}>
              🛒 {cartItems.length > 0 && <span className="cart-count">{cartItems.length}</span>}
            </button>
          </li>
        </ul>
      </nav>

      {cartOpen && (
        <div className="mini-cart glass">
          <h2>Your Cart</h2>
          {cartItems.length === 0 ? (
            <p>Cart is empty.</p>
          ) : (
            <>
              <div className="mini-cart-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="mini-cart-item">
                    <div className="mini-cart-item-info">
                      <img src={item.image} alt={item.name} />
                      <span>{item.name} x{item.quantity || 1}</span>
                    </div>
                    <button className="btn-remove" onClick={() => removeFromCart(item.id)}>❌</button>
                  </div>
                ))}
              </div>
              <div className="mini-cart-total">
                Total: $
                {cartItems.reduce((total, item) => {
                  const priceNum = parseFloat(item.price.replace("$", ""));
                  return total + priceNum * (item.quantity || 1);
                }, 0)}
              </div>
              <button className="btn-clear" onClick={clearCart}>Clear Cart</button>
            </>
          )}
          <button className="btn-close" onClick={toggleCart}>Close</button>
        </div>
      )}
    </>
  );
}
