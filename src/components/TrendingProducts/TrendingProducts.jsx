import "./TrendingProducts.css";
import ProductCard from "../ProductCard/ProductCard";

import { useEffect, useState } from "react";

function TrendingProducts(){

    const [products,setProducts]=useState([]);

    useEffect(()=>{

        fetch("https://fakestoreapi.com/products?limit=4")
        .then(res=>res.json())
        .then(data=>setProducts(data))

    },[])

    return(

        <section className="trending">

            <h2> Trending Products</h2>

            <div className="product-grid">

                {products.map((item)=>(
                    <ProductCard
                    key={item.id}
                    product={item}
                    />
                ))}

            </div>

        </section>

    )

}

export default TrendingProducts;