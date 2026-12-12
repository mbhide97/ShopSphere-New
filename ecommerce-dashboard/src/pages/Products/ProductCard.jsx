
// import { useContext } from "react";
// import { useNavigate } from "react-router-dom";

// import {
//   FaShoppingCart,
//   FaHeart,
//   FaStar,
//   FaEye,
// } from "react-icons/fa";

// import { CartContext } from "../../context/CartContext";
// import { WishlistContext } from "../../context/WishlistContext";

// function ProductCard({ item }) {
//   const navigate = useNavigate();

//   const { addToCart } = useContext(CartContext);

//   const {
//     wishlist = [],
//     addToWishlist,
//     removeFromWishlist,
//   } = useContext(WishlistContext);

//   const isWishlist = wishlist.some(
//     (product) =>
//       String(product.id || product._id) === String(item.id)
//   );

//   // VIEW DETAILS
//   const openProductDetails = () => {
//     navigate(`/product/${item.id}`);
//   };

//   // WISHLIST
//   const handleWishlist = (e) => {
//     e.stopPropagation();

//     if (isWishlist) {
//       removeFromWishlist(item.id);
//     } else {
//       addToWishlist(item);
//     }
//   };

//   // ADD TO CART
//   const handleAddToCart = (e) => {
//     e.stopPropagation();
//     addToCart(item);
//   };

//   return (
//     <div
//       className="product-card"
//       onClick={openProductDetails}
//     >
//       {/* PRODUCT IMAGE */}

//       <div className="product-image">
//         <img
//           src={item.image}
//           alt={item.name || "Product"}
//           onError={(e) => {
//             e.currentTarget.style.display = "none";
//           }}
//         />

//         {item.oldPrice > item.price && (
//           <span className="discount">
//             {Math.round(
//               ((item.oldPrice - item.price) / item.oldPrice) * 100
//             )}
//             % OFF
//           </span>
//         )}

//         {/* WISHLIST */}

//         <div className="product-icons">
//           <button
//             type="button"
//             aria-label={
//               isWishlist
//                 ? "Remove from wishlist"
//                 : "Add to wishlist"
//             }
//             onClick={handleWishlist}
//           >
//             <FaHeart
//               color={isWishlist ? "#EF4444" : "currentColor"}
//             />
//           </button>
//         </div>
//       </div>

//       {/* PRODUCT INFORMATION */}

//       <div className="product-info">

//         <span className="category">
//           {item.category}
//         </span>

//         <h3>{item.name}</h3>

//         {/* RATING */}

//         <div className="rating">
//           {[1, 2, 3, 4, 5].map((star) => (
//             <FaStar key={star} />
//           ))}

//           <span>({item.rating || 0})</span>
//         </div>

//         {/* PRICE */}

//         <div className="price">
//           <span className="new-price">
//             ₹{item.price}
//           </span>

//           {item.oldPrice > item.price && (
//             <span className="old-price">
//               ₹{item.oldPrice}
//             </span>
//           )}
//         </div>

//         {/* ACTION BUTTONS */}

//         <div className="product-actions">

//           <button
//             type="button"
//             className="view-details-btn"
//             onClick={(e) => {
//               e.stopPropagation();
//               openProductDetails();
//             }}
//           >
//             <FaEye />
//             <span>View Details</span>
//           </button>

//           <button
//             type="button"
//             className="cart-btn"
//             onClick={handleAddToCart}
//           >
//             <FaShoppingCart />
//             <span>Add To Cart</span>
//           </button>

//         </div>

//       </div>
//     </div>
//   );
// }

// export default ProductCard;


import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaShoppingCart,
  FaHeart,
  FaStar,
  FaEye,
} from "react-icons/fa";

import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";

function ProductCard({ item }) {
  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);

  const {
    wishlist = [],
    addToWishlist,
    removeFromWishlist,
  } = useContext(WishlistContext);


  /* =========================
     WISHLIST CHECK
  ========================= */

  const isWishlist = wishlist.some(
    (product) =>
      String(product.id || product._id) === String(item.id)
  );


  /* =========================
     VIEW DETAILS
  ========================= */

  const openProductDetails = () => {
    navigate(`/product/${item.id}`);
  };


  /* =========================
     WISHLIST
  ========================= */

  const handleWishlist = (e) => {
    e.stopPropagation();

    if (isWishlist) {
      removeFromWishlist(item.id);
    } else {
      addToWishlist(item);
    }
  };


  /* =========================
     ADD TO CART
  ========================= */

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(item);
  };


  /* =========================
     RATING
  ========================= */

  const rating = Math.max(
    0,
    Math.min(5, Number(item.rating) || 0)
  );

  const numReviews = Number(item.numReviews) || 0;


  /* =========================
     PRODUCT CARD UI
  ========================= */

  return (
    <div
      className="product-card"
      onClick={openProductDetails}
    >

      {/* PRODUCT IMAGE */}

      <div className="product-image">

        <img
          src={item.image}
          alt={item.name || "Product"}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        {item.oldPrice > item.price && (
          <span className="discount">
            {Math.round(
              ((item.oldPrice - item.price) / item.oldPrice) * 100
            )}
            % OFF
          </span>
        )}


        {/* WISHLIST */}

        <div className="product-icons">

          <button
            type="button"
            aria-label={
              isWishlist
                ? "Remove from wishlist"
                : "Add to wishlist"
            }
            onClick={handleWishlist}
          >
            <FaHeart
              color={isWishlist ? "#EF4444" : "currentColor"}
            />
          </button>

        </div>

      </div>


      {/* PRODUCT INFORMATION */}

      <div className="product-info">

        <span className="category">
          {item.category}
        </span>

        <h3>{item.name}</h3>


        {/* CUSTOMER RATING */}

        <div className="rating">

          <div className="product-rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                color={
                  star <= Math.round(rating)
                    ? "#F59E0B"
                    : "#94A3B8"
                }
              />
            ))}
          </div>

          <span>
            {rating.toFixed(1)}
          </span>

          <span className="review-count">
            ({numReviews} reviews)
          </span>

        </div>


        {/* PRICE */}

        <div className="price">

          <span className="new-price">
            ₹{Number(item.price).toLocaleString("en-IN")}
          </span>

          {item.oldPrice > item.price && (
            <span className="old-price">
              ₹{Number(item.oldPrice).toLocaleString("en-IN")}
            </span>
          )}

        </div>


        {/* ACTION BUTTONS */}

        <div className="product-actions">

          <button
            type="button"
            className="view-details-btn"
            onClick={(e) => {
              e.stopPropagation();
              openProductDetails();
            }}
          >
            <FaEye />
            <span>View Details</span>
          </button>


          <button
            type="button"
            className="cart-btn"
            onClick={handleAddToCart}
          >
            <FaShoppingCart />
            <span>Add To Cart</span>
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;
