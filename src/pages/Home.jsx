import { useState } from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <h1 className="logo">TimeLux</h1>
      <h2> Welcome to Our Store </h2>
    </div>
  );
}

function Hero() {
  return (
    <div className="hero">
      <h2>Discover Elegance in Time</h2>
      <p>Premium automatic watches at an affordable price.</p>
      <button className="shop-btn">Shop Now</button>
    </div>
  );
}
function Inventory() {
  return (
    <section className="inventory">
      <h3>Featured Watches</h3>
      <div className="product-grid">
        <div className="product-card">
          <img src="https://placeholder.com" alt="Watch 1" />
          <h4>Classic Silver</h4>
          <p>$280.00</p>
        </div>
        <div className="product-card">
          <img src="https://placeholder.com" alt="Watch 2" />
          <h4>Elegant Gold</h4>
          <p>$280.00</p>
        </div>
        <div className="product-card">
          <img src="https://placeholder.com" alt="Watch 3" />
          <h4>Modern Black</h4>
          <p>$280.00</p>
        </div>
      </div>
    </section>
  );
}

export default Home;
