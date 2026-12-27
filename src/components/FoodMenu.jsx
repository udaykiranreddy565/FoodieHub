import { useState, useEffect } from "react";
import foodItems from "../data/foodData";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function FoodMenu() {

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart } = useCart();
  const [message, setMessage] = useState("");
  const [selectedFood, setSelectedFood] = useState(null);
  useEffect(() => {
  if (!message) return;

  const timer = setTimeout(() => {
    setMessage("");
  }, 2500);

  return () => clearTimeout(timer);
}, [message]);

  const categories = [
  "All",
  "Ramen",
  "Sushi",
  "Rice Bowls",
  "Snacks",
  "Desserts",
  "Drinks"
];

  const filteredFood = foodItems.filter((food) => {

    const matchesSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      food.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="food-menu">

      <div className="menu-heading">
        <h2>Our Menu</h2>
        <p>Explore delicious meals made for you.</p>
      </div>

      <input
        type="text"
        placeholder="Search your favourite food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
      {message && (
        <div className="cart-toast" role="status">
          <div className="toast-check">✓</div>

          <div className="toast-content">
            <strong>Added to cart</strong>
            <span>{message}</span>
          </div>

          <Link to="/cart" className="toast-cart-link">
            VIEW CART
          </Link>

          <button
            className="toast-close"
            onClick={() => setMessage("")}
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}

      <div className="filter-buttons">

        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category
                ? "filter-btn active"
                : "filter-btn"
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}

      </div>

      <div className="food-grid">

        {filteredFood.length > 0 ? (
          filteredFood.map((food) => (

            <div className="food-card" key={food.id}>

              <img src={food.image} alt={food.name} />

              <div className="food-details">

                <h3>{food.name}</h3>

                <p>{food.description}</p>

                <div className="food-info">
                  <span>⭐ {food.rating}</span>
                  <strong>₹{food.price}</strong>
                </div>

                <button
                className="add-btn"
                onClick={() => {
                    addToCart(food);
                    setMessage(food.name);
                }}
                >
                Add to Cart
                </button>

                <button
                className="details-btn"
                onClick={() => setSelectedFood(food)}
                >
                View Details
                </button>
                

              </div>

            </div>

          ))
        ) : (
          <p className="no-results">
            No food items found.
          </p>
        )}

      </div>

      {selectedFood && (
  <div className="food-modal">
    <div className="food-modal-content">

      <button
        className="close-modal"
        onClick={() => setSelectedFood(null)}
      >
        ✕
      </button>

      <img
        src={selectedFood.image}
        alt={selectedFood.name}
      />

      <h2>{selectedFood.name}</h2>

      <p>{selectedFood.description}</p>

      <p>Category: {selectedFood.category}</p>

      <p>⭐ {selectedFood.rating}</p>

      <h3>₹{selectedFood.price}</h3>

      <button
        className="add-btn"
        onClick={() => {
          addToCart(selectedFood);
          setMessage(selectedFood.name);
          setSelectedFood(null);
        }}
      >
        Add to Cart
      </button>

    </div>
  </div>
)}

    </section>
  );
}

export default FoodMenu;