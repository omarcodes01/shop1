import React from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";

export default function Home() {
  const navigate = useNavigate();

  const featuredProducts = [
    {
      id: 1,
      name: "Sneakers",
      price: "$120",
      image: "https://picsum.photos/300?1",
    },
    {
      id: 2,
      name: "T-Shirt",
      price: "$35",
      image: "https://picsum.photos/300?2",
    },
    {
      id: 3,
      name: "Watch",
      price: "$250",
      image: "https://picsum.photos/300?3",
    },
    {
      id: 4,
      name: "Jacket",
      price: "$150",
      image: "https://picsum.photos/300?4",
    },
  ];

  const categories = [
    { name: "Shoes", image: "https://picsum.photos/200?shoes" },
    { name: "Clothes", image: "https://picsum.photos/200?clothes" },
    { name: "Accessories", image: "https://picsum.photos/200?accessories" },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      feedback: "Amazing products and excellent service! Highly recommend.",
      image: "https://i.pravatar.cc/100?img=1",
    },
    {
      id: 2,
      name: "Michael Lee",
      feedback:
        "The Glassmorphism design is stunning. I love the shopping experience!",
      image: "https://i.pravatar.cc/100?img=2",
    },
    {
      id: 3,
      name: "Emma Wilson",
      feedback: "Fast shipping and quality products. Will buy again.",
      image: "https://i.pravatar.cc/100?img=3",
    },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero glass">
        <h1>Discover Your Style</h1>
        <p>Shop the latest trends with premium design and Neon effects.</p>
        <div className="hero-buttons">
          <button onClick={() => navigate("/shop")} className="btn-primary">
            Shop Now
          </button>
          <button onClick={() => navigate("/shop")} className="btn-secondary">
            Explore
          </button>
        </div>
      </div>

      {/* Featured Products */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <div key={product.id} className="product-card glass">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <button
                className="btn-secondary"
                onClick={() => navigate(`/shop/${product.id}`)}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="categories-grid">
          {categories.map((cat) => (
            <div key={cat.name} className="category-card glass">
              <img src={cat.image} alt={cat.name} />
              <h3>{cat.name}</h3>
              <button className="btn-primary" onClick={() => navigate("/shop")}>
                View Collection
              </button>
            </div>
          ))}
        </div>
      </section>
      {/* testimonials Section */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-carousel">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card glass">
              <img src={t.image} alt={t.name} />
              <p>"{t.feedback}"</p>
              <h4>- {t.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter glass">
        <h2>Subscribe to our Newsletter</h2>
        <p>Get updates about new products and offers.</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <button className="btn-primary">Subscribe</button>
        </div>
      </section>
    </div>
  );
}
