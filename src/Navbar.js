import React from "react";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h1>🛒 My E-Commerce</h1>
      <p>Cart: {cartCount} items</p>
    </nav>
  );
}

export default Navbar;
