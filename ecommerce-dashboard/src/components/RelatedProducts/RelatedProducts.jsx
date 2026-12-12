// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../../services/api";

// import "./RelatedProducts.css";

// function RelatedProducts({ category, currentId }) {

//   const [products, setProducts] = useState([]);

//   const navigate = useNavigate();

//   useEffect(() => {

//     API.get("/products")

//       .then((res) => {

//         const data = res.data.filter((item) =>

//           item.category === category &&
//           item.id !== currentId

//         );

//         setProducts(data);

//       })

//       .catch((err) => console.log(err));

//   }, [category, currentId]);

//   return (

//     <section className="related-products">

//       <h2>You May Also Like</h2>

//       <div className="related-grid">

//         {products.slice(0,4).map((item)=>(

//           <div
//             className="related-card"
//             key={item.id}
//             onClick={() =>
//               navigate(`/product/${item.id}`)
//             }
//           >

//             <img
//               src={item.image}
//               alt={item.title}
//             />

//             <h3>{item.title}</h3>

//             <p>₹ {Math.round(item.price*85)}</p>

//           </div>

//         ))}

//       </div>

//     </section>

//   );

// }

// export default RelatedProducts;


import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaShoppingCart,
  FaEye,
} from "react-icons/fa";

import API from "../../services/api";

import { CartContext } from "../../context/CartContext";

import "./RelatedProducts.css";

function RelatedProducts({ category, currentId }) {
  const [products, setProducts] = useState([]);

  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        const response = await API.get("/products");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.products || [];

        const related = data
          .filter((item) => {
            const itemId = String(item._id || item.id);

            return (
              item.category === category &&
              itemId !== String(currentId)
            );
          })
          .slice(0, 4)
          .map((item) => ({
            ...item,
            id: item._id || item.id,
            name: item.name || item.title || "Product",
            image: item.image || item.imageUrl || "",
            price: Number(item.price) || 0,
          }));

        setProducts(related);
      } catch (error) {
        console.error("Related Products Error:", error);
        setProducts([]);
      }
    };

    if (category && currentId) {
      fetchRelatedProducts();
    }
  }, [category, currentId]);

  const handleViewDetails = (e, id) => {
    e.stopPropagation();
    navigate(`/product/${id}`);
  };

  const handleAddToCart = (e, item) => {
    e.stopPropagation();

    addToCart({
      ...item,
      quantity: 1,
    });
  };

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="related-products">

      <h2>You May Also Like</h2>

      <div className="related-grid">

        {products.map((item) => (

          <div
            className="related-card"
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)}
          >

            <div className="related-image">

              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <div className="related-placeholder">
                  Image Not Available
                </div>
              )}

            </div>

            <h3>{item.name}</h3>

            <p>
              ₹{item.price.toLocaleString("en-IN")}
            </p>

            <div className="related-actions">

              <button
                type="button"
                className="related-view-btn"
                onClick={(e) =>
                  handleViewDetails(e, item.id)
                }
              >
                <FaEye />
                View Details
              </button>

              <button
                type="button"
                className="related-cart-btn"
                onClick={(e) =>
                  handleAddToCart(e, item)
                }
              >
                <FaShoppingCart />
                Add To Cart
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default RelatedProducts;
