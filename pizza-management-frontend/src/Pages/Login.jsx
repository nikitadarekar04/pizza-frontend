import { useState } from "react";
import { loginUser } from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser({
        email: email,
        password: password
      });

      console.log("Login response:", res.data);

      // save logged-in user
      localStorage.setItem("user", JSON.stringify(res.data));

      // role-based navigation
      if (res.data.role?.toUpperCase() === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/customer");
      }

    } catch (error) {
      console.error("Login error:", error);
      alert("Invalid email or password");
    }
  };

  return (
    <>
    
      <div className="login-container">
        <form className="login-box" onSubmit={handleLogin}>
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="login-btn">
            Login
          </button>

          <div className="register-link">
            Not registered yet? <Link to="/register">Register</Link>
          </div>
        </form>
      </div>

    </>
  );
}

export default Login;
