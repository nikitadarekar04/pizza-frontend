import React, { useEffect, useState } from "react";
import { placeOrder } from "../services/api";
import { useNavigate } from "react-router-dom";


import "./MenuItemCard.css";

const CATEGORIES = ["CLASSIC", "GOURMET", "BEVERAGE"];

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.role?.toUpperCase() === "ADMIN";

  useEffect(() => {
    if (!user) navigate("/login");
    else fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const res = await fetch("http://localhost:8080/menu");
      const data = await res.json();
      setMenuItems(data);
    } catch {
      alert("Failed to fetch menu items");
    }
  };

  // 🛒 CUSTOMER: add to cart
  const addToCart = (item, qty) => {
    const existing = cart.find(c => c.menuItem.id === item.id);
    if (existing) {
      setCart(
        cart.map(c =>
          c.menuItem.id === item.id
            ? { ...c, quantity: c.quantity + qty }
            : c
        )
      );
    } else {
      setCart([...cart, { menuItem: item, quantity: qty }]);
    }
  };

  // 📦 CUSTOMER: place order
  const handleOrder = async () => {
    try {
      const orderRequest = {
        customerId: user.id,
        items: cart.map(c => ({
          menuItemId: c.menuItem.id,
          quantity: c.quantity
        }))
      };

      await placeOrder(orderRequest);
      setCart([]); // clear cart
      navigate("/orders"); // redirect to orders page
    } catch {
      alert("Failed to place order");
    }
  };

  // 🗑 ADMIN: delete menu item
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    await fetch(`http://localhost:8080/menu/${id}`, { method: "DELETE" });
    fetchMenuItems();
  };

  // ✏ ADMIN: update menu item
  const handleUpdate = async (item) => {
    await fetch(`http://localhost:8080/menu/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item)
    });
    setEditItem(null);
    fetchMenuItems();
  };

  // ➕ ADMIN: add menu item
  const handleAdd = async (item) => {
    await fetch("http://localhost:8080/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item)
    });
    setShowAddForm(false);
    fetchMenuItems();
  };

  return (
    <>
    <div className="menu-container">
      <h2>Menu</h2>

      {isAdmin && (
        <button className="add-btn" onClick={() => setShowAddForm(true)}>
          ➕ Add Menu Item
        </button>
      )}

      <div className="menu-items">
        {menuItems.map(item => (
          <div key={item.id} className="menu-item-card">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p>Category: {item.category}</p>
            <p>₹{item.price}</p>

            {!isAdmin && <QuantitySelector onAdd={q => addToCart(item, q)} />}

            {isAdmin && (
              <div className="admin-actions">
                <button onClick={() => setEditItem(item)}>✏ Edit</button>
                <button onClick={() => handleDelete(item.id)}>🗑 Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>

      {!isAdmin && cart.length > 0 && (
        <div className="cart-container">
          <h3>Your Order</h3>
          {cart.map(c => (
            <p key={c.menuItem.id}>
              {c.menuItem.name} x {c.quantity}
            </p>
          ))}
          <button onClick={handleOrder}>Place Order</button>
        </div>
      )}

      {showAddForm && (
        <AddForm
          onSave={handleAdd}
          onClose={() => setShowAddForm(false)}
        />
      )}

      {editItem && (
        <EditForm
          item={editItem}
          onSave={handleUpdate}
          onClose={() => setEditItem(null)}
        />
      )}
    </div>
    </>
  );
}

/* ---------- COMPONENTS ---------- */

function QuantitySelector({ onAdd }) {
  const [qty, setQty] = useState(1);
  return (
    <div className="quantity-selector">
      <input type="number" min="1" value={qty} onChange={e => setQty(+e.target.value)} />
      <button onClick={() => onAdd(qty)}>Add</button>
    </div>
  );
}

function AddForm({ onSave, onClose }) {
  const [item, setItem] = useState({
    name: "",
    description: "",
    price: "",
    category: ""
  });

  return (
    <div className="modal">
      <h3>Add Menu Item</h3>
      <input placeholder="Name" onChange={e => setItem({ ...item, name: e.target.value })} />
      <input placeholder="Description" onChange={e => setItem({ ...item, description: e.target.value })} />
      <input type="number" placeholder="Price" onChange={e => setItem({ ...item, price: e.target.value })} />

      {/* CATEGORY DROPDOWN */}
      <select onChange={e => setItem({ ...item, category: e.target.value })}>
        <option value="">Select Category</option>
        {CATEGORIES.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <button onClick={() => onSave(item)}>Save</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
}

function EditForm({ item, onSave, onClose }) {
  const [data, setData] = useState(item);

  return (
    <div className="modal">
      <h3>Edit Menu Item</h3>
      <input value={data.name} onChange={e => setData({ ...data, name: e.target.value })} />
      <input value={data.description} onChange={e => setData({ ...data, description: e.target.value })} />
      <input type="number" value={data.price} onChange={e => setData({ ...data, price: e.target.value })} />

      <select value={data.category} onChange={e => setData({ ...data, category: e.target.value })}>
        {CATEGORIES.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      <button onClick={() => onSave(data)}>Update</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
}

export default Menu;
