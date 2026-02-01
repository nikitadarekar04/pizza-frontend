import React, { useEffect, useState } from "react";
import axios from "axios";
import "./OrderCard.css";

function OrderCard() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/orders") // backend API
      .then((response) => {
        setOrders(response.data);
      })
      .catch((error) => {
        console.error("Error fetching orders:", error);
      });
  }, []);

  return (
    <>
    
    <div style={{ padding: "20px" }}>
      <h2>Orders</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="order-card">
            <h4 className="order-id">Order ID: {order.id}</h4>

            <p className="order-status">
              <b>Status:</b>{" "}
              <span className={`status ${order.status.toLowerCase()}`}>
                {order.status.replaceAll("_", " ")}
              </span>
            </p>

            <p className="order-price"><b>Total Price:</b> ₹ {order.totalPrice}</p>

            <p className="order-time">
              <b>Ordered At:</b> {new Date(order.createdAt).toLocaleString()}
            </p>

            {order.updatedAt && (
              <p className="order-updated">
                <b>Last Updated:</b> {new Date(order.updatedAt).toLocaleString()}
              </p>
            )}

            {/* Display Order Items */}
            {order.items && order.items.length > 0 && (
              <div className="order-items">
                <h5>Items:</h5>
                <ul>
                  {order.items.map((item, index) => (
                    <li key={index}>
                      {item.quantity} × {item.menuItem.name} (₹ {item.menuItem.price})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  </>

  );
}


export default OrderCard;
