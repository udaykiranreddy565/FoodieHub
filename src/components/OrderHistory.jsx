import { useState } from "react";
import { useCart } from "../context/CartContext";

function OrderHistory() {
  const { orders, clearOrders } = useCart();
  const [selectedOrder, setSelectedOrder] = useState(null);

  return (
    <section className="order-history">
      <h2>My Orders</h2>
      {orders.length > 0 && (
  <button
    className="clear-orders-btn"
    onClick={() => {
      if (window.confirm("Are you sure you want to clear all order history?")) {
        clearOrders();
        setSelectedOrder(null);
      }
    }}
  >
    Clear Order History
  </button>
)}

      {orders.length === 0 ? (
        <p className="no-orders">
          You haven't placed any orders yet.
        </p>
      ) : (
        <div className="orders-list">
          {[...orders].reverse().slice(0, 5).map((order) => (
            <div className="order-card" key={order.id}>

              <div className="order-card-header">
                <div>
                  <h3>Order #{order.id}</h3>
                  <p>{order.date}</p>
                </div>

                <span className="order-status">
                  Order Placed
                </span>
              </div>

              <div className="order-card-body">
                <div>
                  <strong>
                    {order.items.length} Items
                  </strong>

                  <p>
                    {order.items.map((item) => item.name).join(", ")}
                  </p>
                </div>

                <h3>₹{order.total}</h3>
              </div>

              <div className="order-card-footer">
              <span>
                Customer: {order.customer.name}
              </span>

              <button
                className="view-order-btn"
                onClick={() => setSelectedOrder(order)}
              >
                View Order Details
              </button>
            </div>

            </div>
          ))}
        </div>
      )}

      {selectedOrder && (
  <div className="order-modal">
    <div className="order-modal-content">

      <button
        className="close-order-modal"
        onClick={() => setSelectedOrder(null)}
      >
        ✕
      </button>

      <h2>Order Details 📦</h2>

      <p>
        <strong>Order ID:</strong> #{selectedOrder.id}
      </p>

      <p>
        <strong>Customer:</strong> {selectedOrder.customer.name}
      </p>

      <p>
        <strong>Phone:</strong> {selectedOrder.customer.phone}
      </p>

      <p>
        <strong>Address:</strong> {selectedOrder.customer.address}
      </p>

      <p>
        <strong>Date:</strong> {selectedOrder.date}
      </p>

      <h3>Ordered Items</h3>

      {selectedOrder.items.map((item) => (
        <div className="modal-order-item" key={item.id}>
          <span>
            {item.name} × {item.quantity}
          </span>

          <strong>
            ₹{item.price * item.quantity}
          </strong>
        </div>
      ))}

      <h3 className="modal-order-total">
        Total: ₹{selectedOrder.total}
      </h3>

    </div>
  </div>
)}
    </section>
  );
}

export default OrderHistory;