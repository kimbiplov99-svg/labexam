import React from "react";
import "./App.css";

function Header() {
  return (
    <header className="header">
      <h1>Product Catalog</h1>
    </header>
  );
}

function ProductItem({ name, price, image }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h3>{name}</h3>
      <p>₹{price}</p>
      <button>Add to Cart</button>
    </div>
  );
}

function ProductList() {
  const products = [
    { id: 1, name: "Laptop", price: 55000, image: "laptop.jpg" },
    { id: 2, name: "Smartphone", price: 25000, image: "smartphone.jpg" },
    { id: 3, name: "Headphones", price: 2000, image: "headphones.jpg" },
    { id: 4, name: "Smart Watch", price: 5000, image: "smartwatch.jpg" }
  ];

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductItem
          key={product.id}
          name={product.name}
          price={product.price}
          image={product.image}
        />
      ))}
    </div>
  );
}

function App() {
  return (
    <div className="app">
      <Header />
      <ProductList />
    </div>
  );
}

export default App;