import { useEffect, useState } from "react";
import "./FeaturedProducts.css";
import ProductCard from "../ProductCard/ProductCard";

function FeaturedProducts() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch("https://fakestoreapi.com/products?limit=8")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.log("Error fetching products:", error);
      });

  }, []);

  return (
    <section className="featured" id="featured">

      <h2>Featured Products</h2>

      <div className="product-grid">

        {products.map((item) => (
          <ProductCard
            key={item.id}
            product={item}
          />
        ))}

      </div>

    </section>
  );
}

export default FeaturedProducts;