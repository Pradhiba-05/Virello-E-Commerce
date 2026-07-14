import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import "./Wishlist.css";

function Wishlist(){

    const { wishlist, removeFromWishlist } =
    useContext(WishlistContext);

    if(wishlist.length===0){

        return(
            <div className="empty-cart">
                <h2>Your Wishlist is Empty ❤️</h2>
            </div>
        )

    }

    return(

        <section className="wishlist-page">

            <h1>My Wishlist</h1>

            {wishlist.map((item)=>(

                <div
                className="wishlist-item"
                key={item.id}
                >

                    <img
                    src={item.image}
                    alt={item.title}
                    />

                    <div className="wishlist-info">

                        <h3>{item.title}</h3>

                        <h2>
                        ₹{Math.round(item.price*86).toLocaleString("en-IN")}
                        </h2>

                        <button
                        className="remove-btn"
                        onClick={()=>removeFromWishlist(item.id)}
                        >
                        Remove
                        </button>

                    </div>

                </div>

            ))}

        </section>

    )

}

export default Wishlist;