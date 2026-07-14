import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard/ProductCard";
import "./Shop.css";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
function Shop() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

const filteredProducts = products.filter((item)=>{

const matchesSearch =
item.title.toLowerCase().includes(search.toLowerCase());

const matchesCategory =
category==="all" || item.category===category;

return matchesSearch && matchesCategory;

});
  return (
    <section className="shop">

      <h1>All Products</h1>

      <input
        className="search-input"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="category-buttons">

<button onClick={()=>setCategory("all")}>
All
</button>

<button onClick={()=>setCategory("electronics")}>
Electronics
</button>

<button onClick={()=>setCategory("jewelery")}>
Jewellery
</button>

<button onClick={()=>setCategory("men's clothing")}>
Men
</button>

<button onClick={()=>setCategory("women's clothing")}>
Women
</button>

</div>

<div className="product-grid">

  {products.length === 0 ? (

    Array.from({ length: 8 }).map((_, index) => (

      <div className="loading-card" key={index}>

        <Skeleton height={220} />

        <Skeleton
          height={25}
          style={{ marginTop: "15px" }}
        />

        <Skeleton width={120} />

        <Skeleton
          height={40}
          style={{ marginTop: "15px" }}
        />

      </div>

    ))

  ) : (

    filteredProducts.map((product) => (

      <ProductCard
        key={product.id}
        product={product}
      />

    ))

  )}

</div>

    </section>
  );
}

export default Shop;