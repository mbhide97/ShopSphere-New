
import { createContext, useState } from "react";

export const WishlistContext = createContext();

function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);

  const addToWishlist = (product) => {
    const productId = product._id || product.id;

    if (!productId) {
      console.error("Product ID is missing");
      return;
    }

    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some(
        (item) => (item._id || item.id) === productId
      );

      if (exists) {
        return prevWishlist;
      }

      return [...prevWishlist, product];
    });
  };

  const removeFromWishlist = (id) => {
    setWishlist((prevWishlist) =>
      prevWishlist.filter(
        (item) => (item._id || item.id) !== id
      )
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export default WishlistProvider;
