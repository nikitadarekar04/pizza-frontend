import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { getAllUsers, deleteUser } from "../services/api";
import "./Users.css";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 Redirect if not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      let res;
      if (user.role?.toUpperCase() === "ADMIN") {
        // Admin: fetch all users
        res = await getAllUsers();
        setUsers(res.data);
      } else {
        // Regular user: show only themselves
        setUsers([user]);
      }
    } catch (err) {
      console.error("Fetch Users Error:", err.response?.data || err.message);
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(id);
        alert("User deleted");
        fetchUsers();
      } catch (err) {
        console.error("Delete User Error:", err.response?.data || err.message);
        alert("Delete failed");
      }
    }
  };

  if (loading) return <p>Loading users...</p>;

  return (
    <div className="users-page">
      <h2>👤 Users Management</h2>

      <div className="users-table">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(u.id)}
                    disabled={u.role === "ADMIN" || u.id === user.id}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;
