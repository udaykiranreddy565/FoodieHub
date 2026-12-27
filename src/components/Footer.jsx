
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-about">
          <h2>Foodie<span>Hub.</span></h2>
          <p>
            Delicious food, fresh ingredients and
            happy moments delivered to your doorstep.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/cart">Cart</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: udaykiranreddy458@gmail.com</p>
          <p>Phone: +91 8247437759</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 FoodieHub. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;
