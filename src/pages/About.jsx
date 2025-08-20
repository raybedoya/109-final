import { useState } from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <h1>About Us</h1>
      <p className="about-intro">
        At Classic Timeless Watches, we believe a watch is more than just a
        timekeeper — it's a statement of elegance, precision, and individuality.
      </p>

      <div className="about-section">
        <h2>Our Story</h2>
        <p>
          Founded with a passion for horology, our mission is to provide
          high-quality automatic and quartz watches that are both stylish and
          affordable. Each piece is carefully curated for those who appreciate
          fine craftsmanship without breaking the bank.
        </p>
      </div>

      <div className="about-section">
        <h2>Why Choose Us?</h2>
        <ul>
          <li>Elegant and premium designs</li>
          <li>Affordable luxury for everyone</li>
          <li>Exceptional customer service</li>
          <li>A wide range of styles for any occasion</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>Our Promise</h2>
        <p>
          When you wear one of our watches, you don't just wear an accessory —
          you carry a story of tradition, craftsmanship, and confidence.
        </p>
      </div>
    </div>
  );
}

export default About;
