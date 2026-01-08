import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">ShopVerse</Link>

        <input
          className="search"
          placeholder="Search for Products, Brands and More"
        />

        <div className="nav-actions">
          <button className="login-btn">Login</button>
          <span>Become a Seller</span>
          <span>Cart</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
