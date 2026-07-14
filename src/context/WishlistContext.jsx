import { createContext, useState } from "react";
import toast from "react-hot-toast";
export const WishlistContext = createContext();

export function WishlistProvider({ children }) {

  const [wishlist, setWishlist] = useState([]);

  const addToWishlist = (product) => {
    
    toast.success("Added to Wishlist ❤️");
    const exists = wishlist.find(item => item.id === product.id);

    if(!exists){

      setWishlist([...wishlist, product]);

    }

  };

  const removeFromWishlist = (id) => {

    setWishlist(wishlist.filter(item=>item.id!==id));

  };

  return(

    <WishlistContext.Provider
    value={{
      wishlist,
      addToWishlist,
      removeFromWishlist
    }}
    >

      {children}

    </WishlistContext.Provider>

  );

}