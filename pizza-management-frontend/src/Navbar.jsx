import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Left side brand */}
      <div className="nav-left">
        Pizza Paradise
      </div>

      {/* Right side links */}
      <div className="nav-right">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/menu">Menu</Link>
        <Link className="nav-link" to="/login">Login</Link>
        <Link className="nav-link" to="/register">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;
