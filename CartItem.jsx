
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    state => state.cart.items
  );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleIncrease = (item) => {
    dispatch(updateQuantity({
      id: item.id,
      quantity: item.quantity + 1
    }));
  };

  const handleDecrease = (item) => {
    dispatch(updateQuantity({
      id: item.id,
      quantity: item.quantity - 1
    }));
  };

  return (
    <div>
      <h1>Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          <div className="plant-container">
            {cartItems.map(item => (
              <div className="plant-card" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                />

                <h3>{item.name}</h3>

                <p>Unit Price: ₹{item.price}</p>

                <p>Quantity: {item.quantity}</p>

                <p>
                  Subtotal: ₹{item.price * item.quantity}
                </p>

                <button onClick={() => handleDecrease(item)}>
                  -
                </button>

                <button onClick={() => handleIncrease(item)}>
                  +
                </button>

                <button
                  onClick={() => dispatch(removeItem(item.id))}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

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
