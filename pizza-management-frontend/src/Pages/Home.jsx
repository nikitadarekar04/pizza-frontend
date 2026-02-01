import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <>
      
      <div className="home-container">
        <div className="home-content">
          <h1>🍕 Pizza Paradise</h1>
          <p>Fresh pizza | Fast delivery | Best taste</p>

          <div className="home-buttons">
            <Link to="/login">
              <button className="home-btn">Login</button>
            </Link>

            <Link to="/register">
              <button className="home-btn">Register</button>
            </Link>
          </div>
        </div>
      </div>
     
    </>
  );
}

export default Home;
