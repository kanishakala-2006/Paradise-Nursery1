
import React from "react";
import "./App.css";
import ProductList from "./ProductList";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";

function App() {
  const [page, setPage] = React.useState("home");

  return (
    <div>
      <nav className="navbar">
        <h2 style={{ color: "white" }}>Paradise Nursery</h2>
        <div>
          <a href="#" onClick={() => setPage("home")}>Home</a>
          <a href="#" onClick={() => setPage("plants")}>Plants</a>
          <a href="#" onClick={() => setPage("cart")}>Cart</a>
          <a href="#" onClick={() => setPage("about")}>About</a>
        </div>
      </nav>

      {page === "home" && <AboutUs />}
      {page === "plants" && <ProductList />}
      {page === "cart" && <CartItem />}
      {page === "about" && <AboutUs />}
    </div>
  );
}

export default App;
