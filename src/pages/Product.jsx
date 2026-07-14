import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import "./Product.css";
function Product() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const { addToCart } = useContext(CartContext);

  const { addToWishlist } = useContext(WishlistContext);

  useEffect(() => {

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));

  }, [id]);

if (!product) {

  return (

    <section
      className="product-details"
      style={{ padding: "100px 8%" }}
    >

      <Skeleton
        width={350}
        height={350}
      />

      <div style={{ flex: 1 }}>

        <Skeleton height={45} />

        <Skeleton
          width={180}
          height={35}
          style={{ margin: "20px 0" }}
        />

        <Skeleton count={5} />

        <Skeleton
          width={180}
          height={50}
          style={{ marginTop: "30px" }}
        />

      </div>

    </section>

  );

}

  return (
    <section className="product-details">

      <div className="product-image">

        <img src={product.image} alt={product.title} />

      </div>

      <div className="product-info">

        <h1>{product.title}</h1>

        <h2>
          ₹{Math.round(product.price * 86).toLocaleString("en-IN")}
        </h2>

        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
        Add to Cart
        </button>

      </div>

      <button
className="wishlist-btn"
onClick={()=>addToWishlist(product)}
>

❤️ Add to Wishlist

</button>

    </section>
  );
}

export default Product;