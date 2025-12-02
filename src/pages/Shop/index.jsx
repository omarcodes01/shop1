import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";
import { CartContext } from "../../context/CartContext";

const productsData = [
  { id: 1,image:"https://picsum.photos/300?$1", name: "Sneakers", price: "$120", category: "Shoes" },
  { id: 2,image:"https://picsum.photos/300?$2", name: "T-Shirt", price: "$35", category: "Clothes" },
  { id: 3,image:"https://picsum.photos/300?$3", name: "Watch", price: "$250", category: "Accessories" },
  { id: 4,image:"https://picsum.photos/300?$4", name: "Jacket", price: "$150", category: "Clothes" },
  { id: 5,image:"https://picsum.photos/300?$5", name: "Boots", price: "$180", category: "Shoes" },
  { id: 6,image:"https://picsum.photos/300?$6", name: "Sneakers", price: "$120", category: "Shoes" },
  { id: 7,image:"https://picsum.photos/300?$7", name: "T-Shirt", price: "$35", category: "Clothes" },
  { id: 8,image:"https://picsum.photos/300?$8", name: "Watch", price: "$250", category: "Accessories" },
  { id: 9,image:"https://picsum.photos/300?$9", name: "Jacket", price: "$150", category: "Clothes" },
  { id: 10,image:"https://picsum.photos/300?$10", name: "Boots", price: "$180", category: "Shoes" },
];

export default function Shop() {
  const [filter, setFilter] = useState("All");
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const filteredProducts =
    filter === "All"
      ? productsData
      : productsData.filter((product) => product.category === filter);

  return (
    <div className="shop shop-container">
  <h1 className="shop-title">Shop Our Collection</h1>

  <div className="shop-filters filters glass">
    <button onClick={() => setFilter("All")}>All</button>
    <button onClick={() => setFilter("Shoes")}>Shoes</button>
    <button onClick={() => setFilter("Clothes")}>Clothes</button>
    <button onClick={() => setFilter("Accessories")}>Accessories</button>
  </div>

  <div className="shop-products products-grid">
    {filteredProducts.map((product, index) => (
      <div
        key={product.id}
        className="shop-product product-card glass"
        style={{ animationDelay: `${index * 0.1}s` }}
      >
        <div className="shop-product-image product-imageshop">
          <img src={product.image} alt={product.name} />
        </div>
        <h2 className="shop-product-name product-name">{product.name}</h2>
        <p className="shop-product-price product-price">{product.price}</p>

        <div className="shop-product-buttons product-buttons">
          <button
            className="btn-primary"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
          <button
            className="btn-secondary"
            onClick={() => navigate(`/shop/${product.id}`)}
          >
            View Details
          </button>
        </div>
      </div>
    ))}
  </div>
</div>

  );
}
