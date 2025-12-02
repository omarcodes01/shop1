import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/Home";
import ShopPage from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import CartPage from "./pages/Cart";
import CartProvider from "./context/CartContext";
import Navbar from "./components/Navbar";
import About from "./pages/About/insex";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          
        </Routes>
      </Router>
    </CartProvider>
  );
}
