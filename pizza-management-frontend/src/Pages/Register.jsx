import { useState } from "react";
import { registerUser } from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";

function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    role: "CUSTOMER", // ✅ default role
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      console.log("Sending user:", user); // ✅ debug
      await registerUser(user);
      alert("Registration successful");
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Registration failed");
    }
  };

  return (
    <>
    
      <div className="register-container">
        <form className="register-box" onSubmit={handleRegister}>
          <h2>Register</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={user.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={user.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
            required
          />

          <select
            name="role"
            value={user.role}
            onChange={handleChange}
            required
          >
            <option value="CUSTOMER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>

          <button type="submit" className="register-btn">
            Register
          </button>

          <div className="login-link">
            Already registered? <Link to="/login">Login</Link>
          </div>
        </form>
      </div>

    </>
  );
}

export default Register;
