import { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../services/api";
import { Navigate, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 Admin protection
  if (!user || user.role?.toUpperCase() !== "ADMIN") {
    return <Navigate to="/login" replace />;
  }

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await getAllOrders();
    setOrders(res.data);
  };

  const changeStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      alert("Order status updated");
      fetchOrders();
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Failed to update status");
    }
  };

  // 🚪 LOGOUT FUNCTION
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="admin-dashboard">
      {/* ========== SIDEBAR ========== */}
      <aside className="sidebar">
        <h2>🍕 Pizza Admin</h2>
        <ul>
          <li onClick={() => navigate("/admin")}>Dashboard</li>
          <li onClick={() => navigate("/menu")}>Manage Menu</li>
          <li onClick={() => navigate("/orders")}>Orders</li>
          <li onClick={() => navigate("/users")}>Users</li>
          <li>Settings</li>

          {/* LOGOUT */}
          <li className="logout" onClick={handleLogout}>
           Logout
          </li>
        </ul>
      </aside>

      {/* ========== MAIN CONTENT ========== */}
      <main className="main-content">
        <header className="header">
          <h2>Welcome, Admin</h2>
        </header>

        {/* ========== STATS ========== */}
        <div className="stats-cards">
          <div className="card total">
            Total Orders: {orders.length}
          </div>

          <div className="card pending">
            Pending: {orders.filter(o => o.status === "PENDING").length}
          </div>

          <div className="card delivered">
            Delivered: {orders.filter(o => o.status === "DELIVERED").length}
          </div>
        </div>

        {/* ========== ORDERS TABLE ========== */}
        <div className="orders-table">
          <h3>Recent Orders</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customer?.name}</td>
                  <td>
                    {order.items?.map(item => (
                      <div key={item.id}>
                        {item.pizza?.name} x {item.quantity}
                      </div>
                    ))}
                  </td>
                  <td>₹{order.totalPrice?.toFixed(2) || 0}</td>
                  <td>{order.status}</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={e =>
                        changeStatus(order.id, e.target.value)
                      }
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="OUT_FOR_DELIVERY">
                        OUT_FOR_DELIVERY
                      </option>
                      <option value="DELIVERED">DELIVERED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
