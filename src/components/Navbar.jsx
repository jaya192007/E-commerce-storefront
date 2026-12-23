
import { Link, NavLink } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <Link to="/" className="store-logo">
        <span className="logo-icon">M</span>
        <span>My Store</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/cart" className="cart-link">
          <span>🛒</span> Cart
          <span className="cart-count">{cartCount}</span>
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
