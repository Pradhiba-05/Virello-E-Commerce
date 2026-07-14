import "./Navbar.css";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";
import { Link } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from "../../context/ThemeContext";

import {
  FaShoppingBag,
  FaShoppingCart,
  FaHeart,
  FaSearch,

} from "react-icons/fa";


function Navbar() {

const { darkMode, toggleTheme } = useContext(ThemeContext);  
  
const { cart } = useContext(CartContext);

const { wishlist } = useContext(WishlistContext);

  return (
    <nav className="navbar">

      <div className="logo">
        <FaShoppingBag />
        <span>VIRELLO</span>
      </div>

      <ul className="nav-links">

        <li><Link to="/">Home</Link></li>

        <li><Link to="/shop">Shop</Link></li>

        <li><Link to="/about">About</Link></li>

        <li><Link to="/contact">Contact</Link></li>

      </ul>

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search products..."
        />

      </div>

      <div className="icons">

<button
className="theme-btn"
onClick={toggleTheme}
>

{darkMode ? <FaSun/> : <FaMoon/>}

</button>


  <Link to="/wishlist" className="icon-link">
    <FaHeart />
    <span className="badge">{wishlist.length}</span>
  </Link>

  <Link to="/cart" className="icon-link">
    <FaShoppingCart />
    <span className="badge">{cart.length}</span>
  </Link>

  

</div>

    </nav>
  );
}

export default Navbar;