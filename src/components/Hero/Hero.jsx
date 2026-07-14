import "./Hero.css";
import Button from "../Button/Button";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <p className="hero-tag">
          ✨ New Collection 2026
        </p>

        <h1>
          Experience Shopping Like
          <br />
          <span> Never Before.</span>
        </h1>

        <p className="hero-desc">
          Discover premium fashion, gadgets and lifestyle products
          designed to make everyday shopping simple and enjoyable.
        </p>

        <div className="hero-buttons">

          <Link to="/shop">
            <Button text="Shop Now" />
          </Link>

          <a href="#featured">
            <button className="explore-btn">
              Explore
            </button>
          </a>

        </div>

      </div>

      <div className="hero-right">

       
        <div className="circle two"></div>

<img
  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
  alt="Premium Collection"
/>
      </div>

    </section>
  );
}

export default Hero;