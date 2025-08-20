import React from "react";

function Cart({ cart, addToCart, removeFromCart }) {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <div className="cart">
            <h2>🛍 Cart</h2>
            {cart.length === 0 && <p>No items in cart</p>}

            {cart.map((item) => (
                <div key={item.id} className="cart-item">
                    <p>{item.name}</p>
                    <p>₹{item.price}</p>
                    <p>Qty: {item.qty}</p>
                    <button onClick={() => removeFromCart(item)}>-</button>
                    <button onClick={() => addToCart(item)}>+</button>
                </div>
            ))}

            <h3>Total: ₹{total}</h3>
        </div>
    );
}

export default Cart;
