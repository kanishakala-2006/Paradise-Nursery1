
import React from "react";
import { Provider, useSelector } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice";
import "./App.css";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";

const store = configureStore({
  reducer: {
    cart: cartReducer
  }
});

function NurseryApp() {
  const [page, setPage] = React.useState("home");

  const cartItems = useSelector(
    state => state.cart.items
  );

  const count = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div>
      {page === "home" ? (
        <div className="landing-page">
          <h1>Paradise Nursery</h1>
          <p>Bring Nature Home</p>

          <button onClick={() => setPage("plants")}>
            Get Started
          </button>

          <AboutUs />
        </div>
      ) : (
        <>
          <nav className="navbar">
            <h2 style={{ color: "white" }}>
              Paradise Nursery
            </h2>

            <div>
              <a href="#home" onClick={() => setPage("home")}>
                Home
              </a>

              <a href="#plants" onClick={() => setPage("plants")}>
                Plants
              </a>

              <a href="#cart" onClick={() => setPage("cart")}>
                🛒 Cart ({count})
              </a>
            </div>
          </nav>

          {page === "plants" && <ProductList />}

          {page === "cart" && (
            <CartItem
              onContinueShopping={() => setPage("plants")}
            />
          )}
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <NurseryApp />
    </Provider>
  );
}

export default App;
