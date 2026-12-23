
import { Link } from "react-router-dom";

function Welcome() {
  return (
    <div className="welcome-page">
      <div className="welcome-content">
        <span className="welcome-label">WELCOME TO</span>

        <h1>My Store<span>.</span></h1>

        <p>
          Discover something special.
          Explore our collection and find
          products you'll love.
        </p>

        <Link to="/shop" className="start-shopping-btn">
          Start Shopping →
        </Link>
      </div>

      <div className="welcome-side">
        <span>YOUR STYLE.</span>
        <strong>YOUR STORE.</strong>
        <span>YOUR CHOICE.</span>
      </div>
    </div>
  );
}

export default Welcome;
