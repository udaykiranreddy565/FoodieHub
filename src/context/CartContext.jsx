
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {

  const [cartItems, setCartItems] = useState(() => {
  const savedCart = localStorage.getItem("foodiehub_cart");

  return savedCart ? JSON.parse(savedCart) : [];
});

const [orders, setOrders] = useState(() => {
  const savedOrders = localStorage.getItem("foodiehub_orders");

  return savedOrders ? JSON.parse(savedOrders) : [];
});

const [lastOrder, setLastOrder] = useState(null);

useEffect(() => {
  localStorage.setItem("foodiehub_orders", JSON.stringify(orders));
}, [orders]);

  function clearCart() {
  setCartItems([]);
}

useEffect(() => {
  localStorage.setItem(
    "foodiehub_cart",
    JSON.stringify(cartItems)
  );
}, [cartItems]);

    function addToCart(food) {
    setCartItems((previousItems) => {
        const existingItem = previousItems.find(
        (item) => item.id === food.id
        );

        if (existingItem) {
        return previousItems.map((item) =>
            item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
        }

        return [...previousItems, { ...food, quantity: 1 }];
    });
    }

    function placeOrder(customer) {
    const newOrder = {
    id: Date.now(),
    customer: customer,
    items: [...cartItems],
    total: totalPrice,
    date: new Date().toLocaleDateString(),
    status: "Pending"
  };

    setOrders((previousOrders) => [
        ...previousOrders,
        newOrder
    ]);

    setLastOrder(newOrder);
    setCartItems([]);
    }

    

  function removeFromCart(id) {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  }

  function updateQuantity(id, amount) {

    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }


function clearOrders() {
  setOrders([]);
}


  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartCount,
        totalPrice,
        clearCart,
        clearOrders,
        orders,
        placeOrder,
        lastOrder
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
