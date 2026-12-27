import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        Foodie<span>Hub.</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <ul className={`nav-links ${menuOpen ? "menu-open" : ""}`}>
        <li>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        </li>

        <li>
          <NavLink to="/menu" onClick={closeMenu}>Menu</NavLink>
        </li>

        <li>
          <NavLink to="/orders" onClick={closeMenu}>My Orders</NavLink>
        </li>
      </ul>

      <NavLink
        to="/cart"
        className="cart-btn"
        onClick={closeMenu}
      >
        🛒 Cart ({cartCount})
      </NavLink>
    </nav>
  );
}

export default Navbar;