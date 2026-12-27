import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cartItems, totalPrice, placeOrder, lastOrder } = useCart();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  function handleChange(e) {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  }

function handleOrder(e) {
  e.preventDefault();

  if (cartItems.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  if (!/^[0-9]{10}$/.test(customer.phone)) {
    alert("Please enter a valid 10-digit phone number!");
    return;
  }

  if (!customer.address.trim()) {
  alert("Please enter a valid delivery address!");
  return;
}
  placeOrder(customer);
  setOrderPlaced(true);
}

  if (orderPlaced) {
  return (
    <section className="checkout-section">
      <div className="success-message">

        <h2>Order Placed!</h2>

        <p>Thank you, {lastOrder.customer.name}!</p>

        <p><strong>Order ID:</strong> {lastOrder.id}</p>

        <p><strong>Order Date:</strong> {lastOrder.date}</p>

        <div className="order-summary">
        <h3>Order Summary</h3>

        {lastOrder.items.map((item) => (
            <div className="order-item" key={item.id}>
            <span>
                {item.name} × {item.quantity}
            </span>

            <strong>
                ₹{item.price * item.quantity}
            </strong>
            </div>
        ))}

        <div className="order-total">
            <strong>Total</strong>
            <strong>₹{lastOrder.total}</strong>
        </div>
        </div>

        <p>Your delicious food is being prepared.</p>

        <button onClick={() => navigate("/menu")}>
            Continue Shopping
        </button>

      </div>
    </section>
  );
}

  return (
    <section className="checkout-section">
      <h2>Delivery Details</h2>

      <form onSubmit={handleOrder}>
        <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={customer.name}
            onChange={(e) => {
                const value = e.target.value.replace(/[0-9]/g, "");

                setCustomer({
                ...customer,
                name: value
                });
            }}
            required
        />

        <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={customer.phone}
            onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");

                if (value.length <= 10) {
                setCustomer({
                    ...customer,
                    phone: value
                });
                }
            }}
            required
        />

        <textarea
          name="address"
          placeholder="Delivery Address"
          value={customer.address}
          onChange={handleChange}
          required
        />

        <h3>Total Amount: ₹{totalPrice}</h3>

        <button type="submit">Place Order</button>
      </form>
    </section>
  );
}

export default Checkout;