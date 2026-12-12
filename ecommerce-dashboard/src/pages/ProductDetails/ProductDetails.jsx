
import {
  useEffect,
  useState,
  useContext,
} from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import {
  FaStar,
  FaHeart,
  FaShoppingCart,
} from "react-icons/fa";

import API from "../../services/api";

import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";

import RelatedProducts from "../../components/RelatedProducts/RelatedProducts";

import "./ProductDetails.css";


function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);

  const {
    wishlist = [],
    addToWishlist,
    removeFromWishlist,
  } = useContext(WishlistContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  // REVIEW STATES
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewMessage, setReviewMessage] = useState("");


  /* =================================
     FETCH PRODUCT
  ================================= */

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setProduct(null);
        setQuantity(1);

        const response = await API.get(`/products/${id}`);

        const item =
          response.data?.product || response.data;

        if (!item) {
          setProduct(null);
          return;
        }

        const ratingValue =
          typeof item.rating === "object"
            ? item.rating?.rate ?? item.rating?.average ?? 0
            : item.rating;

        const productData = {
          id: item._id || item.id,
          name: item.name || item.title || "Product",
          title: item.name || item.title || "Product",
          image: item.image || item.imageUrl || "",
          description:
            item.description || "No description available.",
          category: item.category || "Other",
          price: Number(item.price) || 0,
          oldPrice: Number(item.oldPrice) || 0,
          rating: Number(ratingValue) || 0,

          numReviews: Number(item.numReviews) || 0,
          reviews: Array.isArray(item.reviews)
            ? item.reviews
            : [],

          stock:
            item.stock == null
              ? null
              : Math.max(0, Number(item.stock) || 0),
        };

        setProduct(productData);

      } catch (error) {
        console.error("Product Details Error:", error);
        setProduct(null);

      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);


  /* =================================
     LOADING STATE
  ================================= */

  if (loading) {
    return (
      <div className="product-details-message">
        <h2>Loading Product...</h2>
      </div>
    );
  }


  /* =================================
     PRODUCT NOT FOUND
  ================================= */

  if (!product) {
    return (
      <div className="product-details-message">
        <h2>Product Not Found</h2>

        <button
          type="button"
          className="back-products-btn"
          onClick={() => navigate("/products")}
        >
          Back To Products
        </button>
      </div>
    );
  }


  /* =================================
     PRODUCT AVAILABILITY
  ================================= */

  const isOutOfStock = product.stock === 0;

  const isWishlist = wishlist.some(
    (item) =>
      String(item.id || item._id) === String(product.id)
  );


  /* =================================
     QUANTITY HANDLERS
  ================================= */

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const increaseQuantity = () => {
    setQuantity((prev) => {
      if (product.stock !== null && prev >= product.stock) {
        return prev;
      }

      return prev + 1;
    });
  };


  /* =================================
     ADD TO CART
  ================================= */

  const handleAddToCart = () => {
    if (isOutOfStock) return;

    addToCart({
      ...product,
      quantity,
    });
  };


  /* =================================
     BUY NOW
  ================================= */

  const handleBuyNow = () => {
    if (isOutOfStock) return;

    navigate("/checkout", {
      state: {
        product,
        quantity,
      },
    });
  };


  /* =================================
     WISHLIST
  ================================= */

  const handleWishlist = () => {
    if (isWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };


  /* =================================
     SUBMIT CUSTOMER REVIEW
  ================================= */

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    setReviewMessage("");

    const token = localStorage.getItem("token");

    if (!token) {
      setReviewMessage("Please login to submit a review.");
      return;
    }

    if (reviewRating < 1 || reviewRating > 5) {
      setReviewMessage("Please select a star rating.");
      return;
    }

    if (!reviewComment.trim()) {
      setReviewMessage("Please write your review.");
      return;
    }

    try {
      setReviewLoading(true);

      const response = await API.post(
        `/products/${product.id}/reviews`,
        {
          rating: reviewRating,
          comment: reviewComment.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedProduct =
        response.data?.product;

      if (updatedProduct) {
        setProduct((prev) => ({
          ...prev,
          rating: Number(updatedProduct.rating) || 0,
          numReviews:
            Number(updatedProduct.numReviews) || 0,
          reviews: Array.isArray(updatedProduct.reviews)
            ? updatedProduct.reviews
            : prev.reviews,
        }));
      }

      setReviewRating(0);
      setReviewComment("");

      setReviewMessage(
        response.data?.message || "Review Added Successfully!"
      );

    } catch (error) {
      console.error(
        "SUBMIT REVIEW ERROR:",
        error.response?.data || error
      );

      setReviewMessage(
        error.response?.data?.message ||
        "Unable to submit review. Please try again."
      );

    } finally {
      setReviewLoading(false);
    }
  };


  /* =================================
     PRODUCT DETAILS UI
  ================================= */

  return (
    <section className="details-page">

      <div className="details-container">

        {/* PRODUCT IMAGE */}

        <div className="details-image">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <div className="image-placeholder">
              Product Image Not Available
            </div>
          )}
        </div>


        {/* PRODUCT INFORMATION */}

        <div className="details-info">

          <span className="category">
            {product.category}
          </span>

          <h1>{product.name}</h1>


          {/* PRODUCT RATING */}

          <div className="rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                color={
                  star <= Math.round(product.rating)
                    ? "#FBBF24"
                    : "#94A3B8"
                }
              />
            ))}

            <span>
              ({product.rating.toFixed(1)} / 5)
              {" "}({product.numReviews} reviews)
            </span>
          </div>


          {/* PRODUCT PRICE */}

          <div className="price">

            <span className="new-price">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            {product.oldPrice > product.price && (
              <span className="old-price">
                ₹{product.oldPrice.toLocaleString("en-IN")}
              </span>
            )}

          </div>


          {/* DESCRIPTION */}

          <p className="description">
            {product.description}
          </p>


          {/* STOCK STATUS */}

          <div className="product-stock">

            {product.stock === null ? (
              <span className="in-stock">
                Availability: Check with seller
              </span>
            ) : product.stock > 0 ? (
              <span className="in-stock">
                🟢 In Stock ({product.stock} available)
              </span>
            ) : (
              <span className="out-stock">
                🔴 Out Of Stock
              </span>
            )}

          </div>


          {/* QUANTITY */}

          <div className="quantity">

            <button
              type="button"
              onClick={decreaseQuantity}
              disabled={quantity <= 1 || isOutOfStock}
              aria-label="Decrease quantity"
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={increaseQuantity}
              disabled={
                isOutOfStock ||
                (product.stock !== null &&
                  quantity >= product.stock)
              }
              aria-label="Increase quantity"
            >
              +
            </button>

          </div>


          {/* ADD TO CART */}

          <button
            type="button"
            className="cart-btn"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
          >
            <FaShoppingCart />
            {isOutOfStock ? "Out Of Stock" : "Add To Cart"}
          </button>


          {/* BUY NOW */}

          <button
            type="button"
            className="buy-btn"
            onClick={handleBuyNow}
            disabled={isOutOfStock}
          >
            Buy Now
          </button>


          {/* WISHLIST */}

          <button
            type="button"
            className="wish-btn"
            onClick={handleWishlist}
          >
            <FaHeart />

            {isWishlist
              ? " Remove From Wishlist"
              : " Add To Wishlist"}
          </button>

        </div>

      </div>


      {/* =================================
          CUSTOMER REVIEWS SECTION
      ================================= */}

      <section className="reviews-section">

        <div className="reviews-header">

          <span className="reviews-eyebrow">
            CUSTOMER FEEDBACK
          </span>

          <h2>Customer Reviews</h2>

          <div className="reviews-summary">

            <div className="review-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  color={
                    star <= Math.round(product.rating)
                      ? "#F59E0B"
                      : "#94A3B8"
                  }
                />
              ))}
            </div>

            <strong>
              {product.rating.toFixed(1)} / 5
            </strong>

            <span>
              Based on {product.numReviews} reviews
            </span>

          </div>

        </div>


        {/* WRITE REVIEW FORM */}

        <form
          className="review-form"
          onSubmit={handleSubmitReview}
        >

          <h3>Write Your Review</h3>

          <div className="review-rating">

            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={
                  star <= reviewRating ? "active" : ""
                }
                onClick={() => setReviewRating(star)}
                aria-label={`Rate ${star} stars`}
                aria-pressed={reviewRating === star}
              >
                <FaStar />
              </button>
            ))}

            <span className="review-rating-label">
              {reviewRating > 0
                ? `${reviewRating} out of 5`
                : "Select rating"}
            </span>

          </div>


          <textarea
            value={reviewComment}
            onChange={(e) => setReviewComment(e.target.value)}
            placeholder="Share your experience with this product..."
            maxLength={1000}
            required
          />


          <button
            type="submit"
            className="review-submit-btn"
            disabled={reviewLoading}
          >
            {reviewLoading
              ? "Submitting..."
              : "Submit Review"}
          </button>


          {reviewMessage && (
            <p className="review-message" role="status">
              {reviewMessage}
            </p>
          )}

        </form>


        {/* CUSTOMER REVIEW LIST */}

        <div className="reviews-list">

          {product.reviews.length === 0 ? (

            <div className="no-reviews">
              No customer reviews yet. Be the first to review this product!
            </div>

          ) : (

            product.reviews.map((review, index) => (

              <article
                className="review-card"
                key={review._id || index}
              >

                <div className="review-card-header">

                  <span className="review-customer">
                    {review.name || "Customer"}
                  </span>

                  <span className="review-date">
                    {review.createdAt
                      ? new Date(review.createdAt).toLocaleDateString("en-IN")
                      : ""}
                  </span>

                </div>


                <div className="review-card-stars">

                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      color={
                        star <= review.rating
                          ? "#F59E0B"
                          : "#94A3B8"
                      }
                    />
                  ))}

                </div>


                <p className="review-comment">
                  {review.comment}
                </p>

              </article>

            ))

          )}

        </div>

      </section>


      {/* RELATED PRODUCTS */}

      <RelatedProducts
        category={product.category}
        currentId={product.id}
      />

    </section>
  );
}

export default ProductDetails;
