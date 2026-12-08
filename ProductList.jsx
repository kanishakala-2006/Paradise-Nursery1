
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const plants = [
  {
    id: 1,
    name: "Snake Plant",
    price: 250,
    category: "Air Purifying",
    description: "A low-maintenance plant that helps freshen indoor spaces.",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400"
  },
  {
    id: 2,
    name: "Peace Lily",
    price: 300,
    category: "Air Purifying",
    description: "A beautiful flowering plant for indoor spaces.",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400"
  },
  {
    id: 3,
    name: "Areca Palm",
    price: 350,
    category: "Air Purifying",
    description: "A tropical palm that adds freshness to your home.",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400"
  },
  {
    id: 4,
    name: "Spider Plant",
    price: 200,
    category: "Air Purifying",
    description: "An easy-to-grow plant with attractive green leaves.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400"
  },
  {
    id: 5,
    name: "Rubber Plant",
    price: 400,
    category: "Air Purifying",
    description: "A popular indoor plant with glossy leaves.",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400"
  },
  {
    id: 6,
    name: "Aloe Vera",
    price: 180,
    category: "Air Purifying",
    description: "A useful succulent that needs little watering.",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400"
  },
  {
    id: 7,
    name: "Jade Plant",
    price: 220,
    category: "Succulents",
    description: "A compact succulent with thick green leaves.",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400"
  },
  {
    id: 8,
    name: "Echeveria",
    price: 280,
    category: "Succulents",
    description: "A decorative succulent with rosette-shaped leaves.",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400"
  },
  {
    id: 9,
    name: "Haworthia",
    price: 250,
    category: "Succulents",
    description: "A small succulent suitable for desks and shelves.",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400"
  },
  {
    id: 10,
    name: "String of Pearls",
    price: 320,
    category: "Succulents",
    description: "A trailing succulent with round bead-like leaves.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400"
  },
  {
    id: 11,
    name: "Zebra Plant",
    price: 260,
    category: "Succulents",
    description: "A compact plant with distinctive striped leaves.",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400"
  },
  {
    id: 12,
    name: "Burro's Tail",
    price: 300,
    category: "Succulents",
    description: "A trailing succulent with plump leaves.",
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400"
  },
  {
    id: 13,
    name: "Monstera",
    price: 500,
    category: "Indoor Plants",
    description: "A tropical plant with large split leaves.",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400"
  },
  {
    id: 14,
    name: "Pothos",
    price: 220,
    category: "Indoor Plants",
    description: "A climbing plant with attractive heart-shaped leaves.",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400"
  },
  {
    id: 15,
    name: "ZZ Plant",
    price: 350,
    category: "Indoor Plants",
    description: "A hardy indoor plant that needs little maintenance.",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=400"
  },
  {
    id: 16,
    name: "Boston Fern",
    price: 280,
    category: "Indoor Plants",
    description: "A leafy fern that adds a lush green look.",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400"
  },
  {
    id: 17,
    name: "Dracaena",
    price: 400,
    category: "Indoor Plants",
    description: "A decorative plant with long elegant leaves.",
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400"
  },
  {
    id: 18,
    name: "Philodendron",
    price: 320,
    category: "Indoor Plants",
    description: "A popular indoor plant with beautiful green foliage.",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=400"
  }
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const categories = [
    "Air Purifying",
    "Succulents",
    "Indoor Plants"
  ];

  return (
    <div>
      <h1>Our Houseplants</h1>

      {categories.map(category => (
        <section key={category}>
          <h2>{category}</h2>

          <div className="plant-container">
            {plants
              .filter(plant => plant.category === category)
              .map(plant => {
                const added = cartItems.some(
                  item => item.id === plant.id
                );

                return (
                  <div className="plant-card" key={plant.id}>
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <p>Price: ₹{plant.price}</p>

                    <button
                      disabled={added}
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {added ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

export function Navbar({ setPage }) {
  const cartItems = useSelector(state => state.cart.items);

  const count = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <h2
        style={{ color: "white", cursor: "pointer" }}
        onClick={() => setPage("home")}
      >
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
  );
}

export default ProductList;
