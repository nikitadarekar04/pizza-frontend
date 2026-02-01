import { useEffect, useState } from "react";
import { getUserOrders, placeOrder } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./CustomerDashboard.css";

function CustomerDashboard() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 Auth & role protection
  useEffect(() => {
    if (!user || user.role !== "CUSTOMER") {
      navigate("/login");
      return;
    }

    loadOrders();
    loadCart();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await getUserOrders(user.id);
      setOrders(res.data || []);
    } catch (err) {
      console.error("Failed to load orders", err);
    }
  };

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    setCart(savedCart || []);
  };

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const placeCustomerOrder = async () => {
    if (cart.length === 0) {
      alert("Cart is empty. Please add items from menu.");
      return;
    }

    try {
      await placeOrder({
        customerId: user.id,
        items: cart.map(item => ({
          menuItemId: item.id,
          quantity: item.quantity
        }))
      });

      alert("Order placed successfully!");
      setCart([]);
      localStorage.removeItem("cart");
      loadOrders();
    } catch (err) {
      console.error("Order failed", err);
      alert("Failed to place order");
    }
  };

  const updateQuantity = (id, qty) => {
    if (qty <= 0) {
      setCart(cart.filter(i => i.id !== id));
    } else {
      setCart(cart.map(i => i.id === id ? { ...i, quantity: qty } : i));
    }
  };

  const calculateTotal = () =>
    cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const statusClass = status => {
    if (status === "PENDING") return "status pending";
    if (status === "OUT_FOR_DELIVERY") return "status out";
    if (status === "DELIVERED") return "status delivered";
    return "status";
  };

  return (
    <div className="dashboard-container">
      <h2>Welcome, {user.name}</h2>

      {/* CART */}
      <div className="cart-section">
        <h3>Your Cart</h3>

        {cart.length === 0 ? (
          <>
            <p>No items in cart</p>
            <button onClick={() => navigate("/menu")}>
              Go to Menu
            </button>
          </>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <p>{item.name}</p>
                <p>₹{item.price}</p>

                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
            ))}

            <h4>Total: ₹{calculateTotal()}</h4>
            <button onClick={placeCustomerOrder}>
              Place Order
            </button>
          </>
        )}
      </div>

      {/* ORDERS */}
      <h3>Your Orders</h3>

      {orders.length === 0 ? (
        <p>No orders placed yet</p>
      ) : (
        orders.map(order => (
          <div key={order.id} className="order-card">
            <p><b>Order ID:</b> {order.id}</p>
            <p><b>Total:</b> ₹{order.totalPrice}</p>
            <p>
              <b>Status:</b>
              <span className={statusClass(order.status)}>
                {order.status}
              </span>
            </p>

            <div>
              {order.items?.map(item => (
                <p key={item.id}>
                  {item.menuItem.name} × {item.quantity}
                </p>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default CustomerDashboard;
