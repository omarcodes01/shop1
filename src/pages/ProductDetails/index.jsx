import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import "./style.css";
import { CartContext } from "../../context/CartContext";

const products = [
  {
    id: 1,
    name: "Sneakers",
    price: 120,
    oldPrice: 150,
    discount: 20,
    category: "Shoes",
    description: "Premium sneakers with breathable fabric and soft sole.",
    images: [
      "https://picsum.photos/800/800?1",
      "https://picsum.photos/800/800?2",
      "https://picsum.photos/800/800?3"
    ],
    variants: { colors: ["Black", "White", "Red"], sizes: ["S", "M", "L", "XL"] },
    specs: { Brand: "Nike", Material: "Leather", Weight: "350g", Warranty: "2 years" },
    stock: 12,
    shipping: "Delivery within 3 days · Cash on delivery · 30 days return"
  },
  {
    id: 2,
    name: "T-Shirt",
    price: 35,
    oldPrice: null,
    discount: null,
    category: "Clothes",
    description: "Soft cotton t-shirt, breathable and durable.",
    images: [
      "https://picsum.photos/800/800?4",
      "https://picsum.photos/800/800?5",
      "https://picsum.photos/800/800?6"
    ],
    variants: { colors: ["White", "Blue"], sizes: ["M", "L"] },
    specs: { Brand: "Adidas", Material: "100% Cotton", Weight: "100g", Warranty: "6 months" },
    stock: 0,
    shipping: "Delivery within 5 days · Preorder available"
  }
];

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const product = products.find(p => p.id === parseInt(id));

  // جميع الـ Hooks قبل أي شرط
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem("wishlist_v1") || "[]"); } 
    catch { return []; }
  });
  const [reviews, setReviews] = useState([]);

  // تحديث الـ states بعد ما نعرفوا المنتج
  useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0]);
      setSelectedColor(product.variants?.colors?.[0] || "");
      setSelectedSize(product.variants?.sizes?.[0] || "");
    }
  }, [product]);

  // حفظ wishlist في localStorage
  useEffect(() => { localStorage.setItem("wishlist_v1", JSON.stringify(wishlist)); }, [wishlist]);

  if (!product) return <div className="not-found">Product not found</div>;

  const related = products.filter(p => p.category === product.category && p.id !== product.id);
  const frequentlyBought = products.filter(p => p.id !== product.id).slice(0,2);

  const isInWishlist = pid => wishlist.includes(pid);
  const toggleWishlist = pid => setWishlist(prev => prev.includes(pid) ? prev.filter(x=>x!==pid) : [...prev, pid]);

  const inc = () => setQuantity(q => Math.min(q + 1, product.stock || 999));
  const dec = () => setQuantity(q => Math.max(1, q - 1));

  const handleAddToCart = () => {
    if (product.stock === 0) return alert("Product out of stock");
    const payload = { id: product.id, name: product.name, price: product.price, image: selectedImage, variant: { color: selectedColor, size: selectedSize } };
    addToCart(payload, { quantity, variant: payload.variant });
    alert(`${product.name} added to cart (${quantity})`);
  };

  const submitReview = e => {
    e.preventDefault();
    const name = e.target.name.value || "Anonymous";
    const text = e.target.text.value || "";
    const stars = parseInt(e.target.stars.value || "5",10);
    setReviews(prev => [{ id: Date.now(), name, text, stars, date: new Date().toISOString().slice(0,10) }, ...prev]);
    e.target.reset();
  };

  return (
    <div className="ProductDetails-container">

  <nav className="ProductDetails-breadcrumbs">
    <Link to="/">Home</Link> / <Link to={`/category/${product.category}`}>{product.category}</Link> / <span>{product.name}</span>
  </nav>

  <div className="ProductDetails-main-grid">

    <div className="ProductDetails-gallery ProductDetails-glass">
      <img src={selectedImage} className="ProductDetails-main-image" alt={product.name}/>
      <div className="ProductDetails-thumbs">
        {product.images.map((img,i) => (
          <img key={i} src={img} alt={`thumb-${i}`} onClick={()=>setSelectedImage(img)} className={img===selectedImage?"ProductDetails-thumb ProductDetails-active-thumb":"ProductDetails-thumb"} />
        ))}
      </div>
    </div>

    <div className="ProductDetails-info ProductDetails-glass">
      <h1>{product.name}</h1>
      <div className="ProductDetails-rating">⭐⭐⭐⭐☆ <span>({reviews.length} reviews)</span></div>
      <div className="ProductDetails-price-block">
        <h2 className="ProductDetails-price">${product.price}</h2>
        {product.discount && <div className="ProductDetails-oldprice"><del>${product.oldPrice}</del> <span className="ProductDetails-badge">{product.discount}% OFF</span></div>}
      </div>

      <p className="ProductDetails-description">{product.description}</p>

      <table className="ProductDetails-specs">
        <tbody>
          {Object.entries(product.specs).map(([k,v])=><tr key={k}><td>{k}</td><td>{v}</td></tr>)}
          <tr><td>Stock</td><td>{product.stock>0?`${product.stock} available`:<span className="ProductDetails-out">Out of stock</span>}</td></tr>
        </tbody>
      </table>

      {product.variants?.colors && <div className="ProductDetails-variant-group">
        <label>Color:</label>
        <div className="ProductDetails-options">
          {product.variants.colors.map(c=><button key={c} className={c===selectedColor?"ProductDetails-opt ProductDetails-active":"ProductDetails-opt"} onClick={()=>setSelectedColor(c)}>{c}</button>)}
        </div>
      </div>}

      {product.variants?.sizes && <div className="ProductDetails-variant-group">
        <label>Size:</label>
        <select value={selectedSize} onChange={e=>setSelectedSize(e.target.value)}>
          {product.variants.sizes.map(s=><option key={s} value={s}>{s}</option>)}
        </select>
      </div>}

      <div className="ProductDetails-purchase-row">
        <div className="ProductDetails-qty">
          <button onClick={dec}>-</button>
          <input type="text" value={quantity} readOnly/>
          <button onClick={inc}>+</button>
        </div>
        <div className="ProductDetails-actions">
          <button className="ProductDetails-btn-add" onClick={handleAddToCart} disabled={product.stock===0}>Add to Cart</button>
          <button className="ProductDetails-btn-wish" onClick={()=>toggleWishlist(product.id)}>{isInWishlist(product.id)?"♥ In Wishlist":"♡ Add to Wishlist"}</button>
        </div>
      </div>

    </div>
  </div>

  <section className="ProductDetails-fbt ProductDetails-glass">
    <h3>Frequently bought together</h3>
    <div className="ProductDetails-fbt-grid">
      {frequentlyBought.map(p=>(
        <div key={p.id} className="ProductDetails-fbt-card">
          <img src={p.images[0]} alt={p.name}/>
          <div>{p.name}</div>
          <div>${p.price}</div>
          <button
          className="ProductDetails-btn-add"
           onClick={()=>addToCart({id:p.id,name:p.name,image:p.images[0],price:p.price},{quantity:1})}>Add</button>
        </div>
      ))}
    </div>
  </section>

  <section className="ProductDetails-related-section">
    <h2>You may also like</h2>
    <div className="ProductDetails-related-grid">
      {related.map(p=>(
        <div key={p.id} className="ProductDetails-related-card ProductDetails-glass">
          <img src={p.images[0]} alt={p.name}/>
          <h3>{p.name}</h3>
          <p>${p.price}</p>
          <button
          className="ProductDetails-btn-secondary"
          onClick={()=>navigate(`/shop/${product.id}`)}>View</button>
        </div>
      ))}
    </div>
  </section>

  <section className="ProductDetails-reviews ProductDetails-glass">
    <h3>Customer reviews</h3>
    <form className="ProductDetails-review-form" onSubmit={submitReview}>
      <input name="name" placeholder="Your name"/>
      <select name="stars" defaultValue="5">
        <option value="5">5 stars</option>
        <option value="4">4 stars</option>
        <option value="3">3 stars</option>
        <option value="2">2 stars</option>
        <option value="1">1 star</option>
      </select>
      <textarea name="text" placeholder="Write your review"/>
      <button type="submit">Submit review</button>
    </form>
    <div className="ProductDetails-reviews-list">
      {reviews.map(r=>(
        <div key={r.id} className="ProductDetails-review-card">
          <div className="ProductDetails-r-top"><strong>{r.name}</strong> <span>{'⭐'.repeat(r.stars)}</span> <small>{r.date}</small></div>
          <div className="ProductDetails-r-text">{r.text}</div>
        </div>
      ))}
    </div>
  </section>

  <div style={{height:60}}/>
</div>

  );
}
