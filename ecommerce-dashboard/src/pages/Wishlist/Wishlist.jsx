
// import { useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaHeart, FaTrashAlt, FaShoppingBag } from "react-icons/fa";

// import { WishlistContext } from "../../context/WishlistContext";
// import "./Wishlist.css";

// function Wishlist() {
//   const { wishlist, removeFromWishlist } = useContext(WishlistContext);
//   const navigate = useNavigate();

//   return (
//     <div className="wishlist-page">
//       <div className="wishlist-header">
//         <span className="wishlist-eyebrow">YOUR COLLECTION</span>

//         <h1 className="wishlist-title">
//           My <span>Wishlist</span>
//           <span className="wishlist-count">{wishlist.length}</span>
//         </h1>

//         <p className="wishlist-subtitle">
//           Your favourite products, all in one place.
//         </p>
//       </div>

//       {wishlist.length === 0 ? (
//         <div className="wishlist-empty">
//           <FaHeart className="wishlist-empty-icon" />

//           <h2>Your Wishlist is Empty</h2>

//           <p>
//             You haven't saved any products yet.
//             Explore our collection and save your favourites here.
//           </p>

//           <button
//             className="wishlist-shop-btn"
//             onClick={() => navigate("/products")}
//           >
//             <FaShoppingBag /> Explore Products
//           </button>
//         </div>
//       ) : (
//         <div className="wishlist-grid">
//           {wishlist.map((item) => (
//             <div className="wishlist-card" key={item.id || item._id}>
//               <img
//                 className="wishlist-image"
//                 src={item.image || item.imageUrl}
//                 alt={item.name || item.title || "Product"}
//               />

//               <h3 className="wishlist-product-name">
//                 {item.name || item.title}
//               </h3>

//               <p className="wishlist-price">
//                 ₹{item.price}
//               </p>

//               <div className="wishlist-actions">
//                 <button
//                   className="wishlist-btn"
//                   onClick={() =>
//                     navigate(`/product/${item.id || item._id}`)
//                   }
//                 >
//                   View Product
//                 </button>

//                 <button
//                   className="wishlist-remove-btn"
//                   onClick={() =>
//                     removeFromWishlist(item.id || item._id)
//                   }
//                   title="Remove from wishlist"
//                 >
//                   <FaTrashAlt />
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Wishlist;



import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHeart,
  FaTrashAlt,
  FaShoppingBag,
} from "react-icons/fa";

import { WishlistContext } from "../../context/WishlistContext";
import "./Wishlist.css";

function Wishlist() {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);
  const navigate = useNavigate();

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <span className="wishlist-eyebrow">
          YOUR COLLECTION
        </span>

        <h1 className="wishlist-title">
          My <span>Wishlist</span>
          <span className="wishlist-count">
            {wishlist.length}
          </span>
        </h1>

        <p className="wishlist-subtitle">
          Your favourite products, all in one place.
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="wishlist-empty">
          <FaHeart className="wishlist-empty-icon" />

          <h2>Your Wishlist is Empty</h2>

          <p>
            You haven't saved any products yet.
            Explore our collection and save your favourites here.
          </p>

          <button
            className="wishlist-shop-btn"
            onClick={() => navigate("/products")}
          >
            <FaShoppingBag />
            Explore Products
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((item) => {
            const productId = item.id || item._id;
            const productName =
              item.name || item.title || "Product";

            return (
              <div className="wishlist-card" key={productId}>
                <img
                  className="wishlist-image"
                  src={
                    item.image ||
                    item.imageUrl ||
                    "https://placehold.co/500x500?text=Product"
                  }
                  alt={productName}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/500x500?text=Product";
                  }}
                />

                <h3 className="wishlist-product-name">
                  {productName}
                </h3>

                <p className="wishlist-price">
                  ₹{item.price}
                </p>

                <div className="wishlist-actions">
                  <button
                    className="wishlist-btn"
                    onClick={() =>
                      navigate(`/product/${productId}`)
                    }
                  >
                    View Product
                  </button>

                  <button
                    type="button"
                    className="wishlist-remove-btn"
                    onClick={() => removeFromWishlist(productId)}
                    title="Remove from wishlist"
                    aria-label={`Remove ${productName} from wishlist`}
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
