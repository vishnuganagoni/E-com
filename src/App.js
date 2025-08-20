import React, { useState } from "react";
import Navbar from "./Navbar";
import ProductList from "./ProductList";
import Cart from "./Cart";

function App() {
  const [cart, setCart] = useState([]);

  // Add product to cart
  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...exist, qty: exist.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // Remove product from cart
  const removeFromCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist.qty === 1) {
      setCart(cart.filter((item) => item.id !== product.id));
    } else {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...exist, qty: exist.qty - 1 }
            : item
        )
      );
    }
  };

  return (
    <div>
      <Navbar cartCount={cart.length} />
      <div className="container">
        <ProductList addToCart={addToCart} />
        <Cart cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />
      </div>
    </div>
  );
}

export default App;
