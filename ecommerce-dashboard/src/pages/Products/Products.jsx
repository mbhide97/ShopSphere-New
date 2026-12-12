
// import { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";

// import API from "../../services/api";
// import ProductCard from "./ProductCard";
// import ProductFilter from "./ProductFilter";

// import "./Products.css";

// function Products() {
//   const location = useLocation();

//   const selectedCategory =
//     location.state?.category || "All";

//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState(selectedCategory);
//   const [sort, setSort] = useState("default");
//   const [maxPrice, setMaxPrice] = useState(100000);

//   /* =========================
//      CATEGORY FROM HOME PAGE
//   ========================= */

//   useEffect(() => {
//     if (location.state?.category) {
//       setCategory(location.state.category);
//     }
//   }, [location.state]);

//   /* =========================
//      FETCH PRODUCTS
//   ========================= */

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await API.get("/products");

//         console.log("Products API Response:", response.data);

//         const productData = Array.isArray(response.data)
//           ? response.data
//           : response.data.products || [];

//         const data = productData.map((item) => ({
//           id: item._id || item.id,
//           name: item.name || item.title || "Product",
//           image: item.image || item.imageUrl || "",
//           price: Number(item.price) || 0,
//           oldPrice:
//             Number(item.oldPrice) ||
//             Number(item.price) ||
//             0,
//           category: item.category || "Other",
//           rating:
//             Number(item.rating?.rate ?? item.rating) || 0,
//         }));

//         setProducts(data);
//       } catch (err) {
//         console.error("Products Fetch Error:", err);

//         setError(
//           err.response?.data?.message ||
//             "Failed to load products."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   /* =========================
//      SEARCH + CATEGORY + PRICE
//   ========================= */

//   const filteredProducts = products
//     .filter((item) => {
//       const matchSearch = item.name
//         .toLowerCase()
//         .includes(search.toLowerCase());

//       const matchCategory =
//         category === "All" ||
//         item.category === category;

//       const matchPrice = item.price <= maxPrice;

//       return (
//         matchSearch &&
//         matchCategory &&
//         matchPrice
//       );
//     })

//     /* =========================
//        SORT PRODUCTS
//     ========================= */

//     .sort((a, b) => {
//       if (sort === "low") {
//         return a.price - b.price;
//       }

//       if (sort === "high") {
//         return b.price - a.price;
//       }

//       if (sort === "rating") {
//         return b.rating - a.rating;
//       }

//       return 0;
//     });

//   /* =========================
//      LOADING
//   ========================= */

//   if (loading) {
//     return (
//       <h2 className="loading">
//         Loading Products...
//       </h2>
//     );
//   }

//   /* =========================
//      ERROR
//   ========================= */

//   if (error) {
//     return (
//       <h2 className="loading">
//         {error}
//       </h2>
//     );
//   }

//   /* =========================
//      PRODUCTS PAGE
//   ========================= */

//   return (
//     <section className="products-page">

//       <h2 className="page-title">
//         {category === "All"
//           ? "Our Products"
//           : `${category} Products`}
//       </h2>

//       <ProductFilter
//         search={search}
//         setSearch={setSearch}
//         category={category}
//         setCategory={setCategory}
//         sort={sort}
//         setSort={setSort}
//         maxPrice={maxPrice}
//         setMaxPrice={setMaxPrice}
//       />

//       <div className="product-grid">

//         {filteredProducts.length > 0 ? (
//           filteredProducts.map((item) => (
//             <ProductCard
//               key={item.id}
//               item={item}
//             />
//           ))
//         ) : (
//           <h2 className="no-product">
//             No Products Found 😔
//           </h2>
//         )}

//       </div>

//     </section>
//   );
// }

// export default Products;


import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import API from "../../services/api";
import ProductCard from "./ProductCard";
import ProductFilter from "./ProductFilter";

import "./Products.css";

function Products() {
  const location = useLocation();

  const selectedCategory =
    location.state?.category || "All";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(selectedCategory);
  const [sort, setSort] = useState("default");
  const [maxPrice, setMaxPrice] = useState(100000);


  /* =========================
     CATEGORY FROM HOME PAGE
  ========================= */

  useEffect(() => {
    if (location.state?.category) {
      setCategory(location.state.category);
    }
  }, [location.state]);


  /* =========================
     FETCH PRODUCTS
  ========================= */

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/products");

        console.log("Products API Response:", response.data);

        const productData = Array.isArray(response.data)
          ? response.data
          : response.data.products || [];

        const data = productData.map((item) => {
          const ratingValue =
            typeof item.rating === "object"
              ? item.rating?.rate ?? item.rating?.average ?? 0
              : item.rating;

          const reviews = Array.isArray(item.reviews)
            ? item.reviews
            : [];

          return {
            id: item._id || item.id,

            name: item.name || item.title || "Product",

            image: item.image || item.imageUrl || "",

            price: Number(item.price) || 0,

            oldPrice:
              Number(item.oldPrice) ||
              Number(item.price) ||
              0,

            category: item.category || "Other",

            rating: Number(ratingValue) || 0,

            numReviews:
              Number(item.numReviews) || reviews.length,

            reviews,
          };
        });

        setProducts(data);

      } catch (err) {
        console.error("Products Fetch Error:", err);

        setError(
          err.response?.data?.message ||
          "Failed to load products."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  /* =========================
     SEARCH + CATEGORY + PRICE
  ========================= */

  const filteredProducts = products
    .filter((item) => {
      const matchSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        category === "All" ||
        item.category === category;

      const matchPrice = item.price <= maxPrice;

      return (
        matchSearch &&
        matchCategory &&
        matchPrice
      );
    })


    /* =========================
       SORT PRODUCTS
    ========================= */

    .sort((a, b) => {
      if (sort === "low") {
        return a.price - b.price;
      }

      if (sort === "high") {
        return b.price - a.price;
      }

      if (sort === "rating") {
        return b.rating - a.rating;
      }

      return 0;
    });


  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <h2 className="loading">
        Loading Products...
      </h2>
    );
  }


  /* =========================
     ERROR
  ========================= */

  if (error) {
    return (
      <h2 className="loading">
        {error}
      </h2>
    );
  }


  /* =========================
     PRODUCTS PAGE
  ========================= */

  return (
    <section className="products-page">

      <h2 className="page-title">
        {category === "All"
          ? "Our Products"
          : `${category} Products`}
      </h2>


      <ProductFilter
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
      />


      {/* PRODUCT COUNT */}

      <div className="products-result-count">
        Showing {filteredProducts.length} of {products.length} products
      </div>


      {/* PRODUCT GRID */}

      <div className="product-grid">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
            />
          ))

        ) : (

          <h2 className="no-product">
            No Products Found 😔
          </h2>

        )}

      </div>

    </section>
  );
}

export default Products;
