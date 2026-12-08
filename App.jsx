
import React from "react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice";
import "./App.css";
import ProductList, { Navbar } from "./ProductList";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";

const store = configureStore({
  reducer: {
    cart: cartReducer
  }
});

function NurseryApp() {
  const [page, setPage] = React.useState("home");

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
          <Navbar setPage={setPage} />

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
