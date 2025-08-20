import React, { useState } from "react";
import ProductCard from "./ProductCard";

const productsData = [
  { id: 1, name: "Laptop", category: "Electronics", price: 50000, img: "https://via.placeholder.com/150" },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000, img: "https://via.placeholder.com/150" },
  { id: 3, name: "T-Shirt", category: "Clothing", price: 500, img: "https://via.placeholder.com/150" },
  { id: 4, name: "Novel", category: "Books", price: 300, img: "https://via.placeholder.com/150" },
];

function ProductList({ addToCart }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredProducts = productsData.filter((product) => {
    return (
      (filter === "All" || product.category === filter) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="product-section">
      <div className="filters">
        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
        </select>
      </div>

      <div className="product-list">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
