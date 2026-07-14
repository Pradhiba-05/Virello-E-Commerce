import "./Footer.css";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">

          <h2>VIRELLO</h2>

          <p>
            Experience Shopping Like Never Before.
          </p>

        </div>

        <div className="footer-links">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>

        </div>

        <div className="footer-social">

          <h3>Follow Us</h3>

          <div className="social-icons">

            <FaGithub />
            <FaLinkedin />
            <FaInstagram />

          </div>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 VIRELLO. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;