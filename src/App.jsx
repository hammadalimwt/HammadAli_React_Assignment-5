import React from "react";
import Counter from "./Components/Counter";
import ProductLike from "./Components/ProductLike";
import "./index.css";

function App() {
  return (
    <div className="app">
      <h1>Interactive Components with useState</h1>

      <section className="counter-section">
        <Counter />
      </section>

      <section className="products-section">
        <h2>Product Likes</h2>
        <div className="products-grid">
          <ProductLike productName="Gaming Laptop" />
          <ProductLike productName="Wireless Headphones" />
          <ProductLike productName="Smartphone" />
        </div>
      </section>
    </div>
  );
}

export default App;