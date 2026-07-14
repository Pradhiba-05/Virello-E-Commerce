import "./ProductCard.css";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
<Link to={`/product/${product.id}`} className="product-link">
    
<div className="product-card">

    <img src={product.image} alt={product.title}/>

    <h3>{product.title}</h3>

    <p className="price">
  ₹{Math.round(product.price * 86).toLocaleString("en-IN")}
</p>

    <button>Add to Cart</button>

</div>

</Link>


  );
}

export default ProductCard;