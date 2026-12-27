import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
    const navigate = useNavigate();

  const {
  cartItems,
  removeFromCart,
  updateQuantity,
  totalPrice,
  clearCart
} = useCart();

  return (
    <section className="cart-section" id="cart">

      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (

        <p className="empty-cart">
          Your cart is empty. Add some delicious food!
        </p>

      ) : (

        <>

          <div className="cart-items">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                <img src={item.image} alt={item.name} />

                <div className="cart-item-details">

                  <h3>{item.name}</h3>

                  <p>₹{item.price} each</p>

                  <div className="quantity-controls">

                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>

                  </div>

                </div>

                <div className="cart-item-actions">

                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          <div className="cart-total">
            <h3>Total: ₹{totalPrice}</h3>

            <button
              className="clear-cart-btn"
              onClick={clearCart}
            >
              Clear Cart
            </button>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>

        </>

      )}

    </section>
  );
}

export default Cart;