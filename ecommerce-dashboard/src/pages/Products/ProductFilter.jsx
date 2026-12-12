
function ProductFilter({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
  maxPrice,
  setMaxPrice,
}) {
  return (
    <div className="products-filter-wrapper">

      {/* SEARCH AND SORT */}

      <div className="top-bar">

        <div className="filter-control search-control">
          <label htmlFor="product-search">
            Search Products
          </label>

          <input
            id="product-search"
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>


        {/* CATEGORY */}

        <div className="filter-control">
          <label htmlFor="product-category">
            Category
          </label>

          <select
            id="product-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Clothing">Clothing</option>
            <option value="Footwear">Footwear</option>
            <option value="Bags">Bags</option>
            <option value="Accessories">Accessories</option>
            <option value="Beauty">Beauty</option>
          </select>
        </div>


        {/* SORT */}

        <div className="filter-control">
          <label htmlFor="product-sort">
            Sort Products
          </label>

          <select
            id="product-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Highest Rating</option>
          </select>
        </div>

      </div>


      {/* PRICE FILTER */}

      <div className="price-filter">

        <div className="price-filter-header">

          <label htmlFor="max-product-price">
            Maximum Price
          </label>

          <strong>
            ₹{maxPrice.toLocaleString("en-IN")}
          </strong>

        </div>

        <input
          id="max-product-price"
          type="range"
          min="500"
          max="100000"
          step="500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />

        <div className="price-range-labels">
          <span>₹500</span>
          <span>₹1,00,000</span>
        </div>

      </div>

    </div>
  );
}

export default ProductFilter;
