
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    state => state.cart.items
  );

  const calculateTotalAmount = () => {
    return cartItems.reduce(
      (total, item) => total + item.quantity * item.price,
      0
    );
  };

  const calculateTotalCost = (item) => {
    return item.quantity * item.price;
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({
      id: item.id,
      quantity: item.quantity + 1
    }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({
        id: item.id,
        quantity: item.quantity - 1
      }));
    } else {
      dispatch(removeItem(item.id));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.id));
  };

  const handleCheckout = () => {
    alert("Coming Soon!");
  };

  return (
    <div className="cart-container">
      <h1>Your Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty!</p>
      ) : (
        <>
          <div className="plant-container">
            {cartItems.map(item => (
              <div className="plant-card cart-item" key={item.id}>

                <img
                  className="cart-item-image"
                  src={item.image}
                  alt={item.name}
                />

                <h3 className="cart-item-name">
                  {item.name}
                </h3>

                <p className="cart-item-cost">
                  Unit Price: ₹{item.price}
                </p>

                <p>Quantity: {item.quantity}</p>

                <p>
                  Subtotal: ₹{calculateTotalCost(item)}
                </p>

                <button onClick={() => handleDecrement(item)}>
                  -
                </button>

                <button onClick={() => handleIncrement(item)}>
                  +
                </button>

                <button
                  className="cart-item-delete"
                  onClick={() => handleRemove(item)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>

          <h2>
            Total Cart Amount: ₹{calculateTotalAmount()}
          </h2>

          <button
            className="get-started-button1"
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </>
      )}

      <button
        className="get-started-button"
        onClick={onContinueShopping}
      >
        Continue Shopping
      </button>
    </div>
  );
}

export default CartItem;
