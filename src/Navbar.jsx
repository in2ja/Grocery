import { NavLink, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBasketShopping } from "@fortawesome/free-solid-svg-icons";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <FontAwesomeIcon icon={faBasketShopping} />
        <span>GroCo</span>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/categories">Categories</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      {/* Icons */}
      <div className="nav-icons">
        <Link to="/categories" title="Search">
          🔍
        </Link>

        <Link to="/cart" className="cart-icon" title="Cart">
          🛒
          {cartCount > 0 && (
            <sup className="cart-count">{cartCount}</sup>
          )}
        </Link>

        <Link to="/login" title="Login">
          👤
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;