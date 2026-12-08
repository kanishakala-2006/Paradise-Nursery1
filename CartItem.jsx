```jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "./CartSlice";

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="plant-container">
      <h1>Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="plant-card" key={item.id}>
              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p>Price: ₹{item.price}</p>

              <p>Quantity: {item.quantity}</p>

              <p>
                Subtotal: ₹{item.price * item.quantity}
              </p>

              <button
                onClick={() => dispatch(decreaseQuantity(item.id))}
              >
                -
              </button>

              <button
                onClick={() => dispatch(increaseQuantity(item.id))}
              >
                +
              </button>

              <button
                onClick={() => dispatch(removeFromCart(item.id))}
              >
                Delete
              </button>
            </div>
          ))}

          <h2>Total Amount: ₹{total}</h2>

          <button onClick={() => alert("Coming Soon")}>
            Checkout
          </button>
        </>
      )}

      <button onClick={onContinueShopping}>
        Continue Shopping
      </button>
    </div>
  );
}

export default CartItem;
```
