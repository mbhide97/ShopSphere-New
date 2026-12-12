
import "./ProductCard.css";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";

import {
  FaHeart,
  FaShoppingCart,
  FaEye,
  FaStar,
} from "react-icons/fa";

function ProductCard({ product }) {
  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);
  const { addToWishlist } = useContext(WishlistContext);

  const productId = product._id || product.id;

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="discount">20% OFF</span>

        <div className="product-icons">
          <button
            type="button"
            title="Add to Wishlist"
            onClick={() => addToWishlist(product)}
          >
            <FaHeart />
          </button>

          <button
            type="button"
            title="View Product"
            onClick={() => navigate(`/product/${productId}`)}
          >
            <FaEye />
          </button>
        </div>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <div className="rating">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <span>({product.rating})</span>
        </div>

        <div className="price">
          <span className="new-price">₹{product.price}</span>
          <span className="old-price">₹{product.oldPrice}</span>
        </div>

        <button
          className="cart-btn"
          onClick={() => addToCart(product)}
        >
          <FaShoppingCart />
          Add To Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
