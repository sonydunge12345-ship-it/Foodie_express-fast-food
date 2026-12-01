
import { Link, useOutletContext } from "react-router-dom";
import { products } from "../data/products.jsx";
import "./Home.css";

function Home() {
  const context = useOutletContext() || {};

  const {
    addToCart,
    toggleWishlist,
    wishlist = [],
  } = context;

  const categories = [
    {
      name: "Noodles",
      subtitle: "Hot & delicious noodles",
      image: products.find((p) => p.category.includes("Noodles"))?.image,
      color: "noodles",
    },
    {
      name: "Fried Rice",
      subtitle: "Freshly prepared rice",
      image: products.find((p) => p.category.includes("Fried Rice"))?.image,
      color: "rice",
    },
    {
      name: "Manchurian",
      subtitle: "Crispy and spicy bites",
      image: products.find((p) => p.category === "Manchurian")?.image,
      color: "manchurian",
    },
    {
      name: "Soft Drinks",
      subtitle: "Refresh yourself",
      image: products.find((p) => p.category === "Cool Drinks")?.image,
      color: "drinks",
    },
  ];

  const trendingProducts = products
    .filter((product) => product.featured)
    .slice(0, 4);

  const isWishlisted = (product) =>
    wishlist.some(
      (item) =>
        item?.id === product.id || item === product.id
    );

  return (
    <main className="foodie-home">

      {/* HERO BANNER */}
      <section className="foodie-hero">
        <div className="foodie-hero-content">
          <span className="hero-small-title">HOT & FRESH</span>

          <h1>
            Craving Something
            <span> Delicious?</span>
          </h1>

          <p>
            Order your favourite fast food from FoodieExpress.
          </p>

          <div className="hero-food-types">
            <span>Noodles</span>
            <span>Fried Rice</span>
            <span>Manchurian</span>
            <span>Soft Drinks</span>
          </div>

          <Link to="/products" className="hero-order-btn">
            Order Now <span>→</span>
          </Link>
        </div>

        <div className="foodie-hero-image">
          <img
            src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=85"
            alt="Delicious noodles"
          />
        </div>
      </section>

      {/* FOOD CATEGORIES */}
      <section className="foodie-category-section">
        <div className="foodie-section-heading">
          <div>
            <h2>
              Food <span>Categories</span>
            </h2>
            <p>
              Choose your favourite category and enjoy the best fast food!
            </p>
          </div>
        </div>

        <div className="foodie-category-grid">
          {categories.map((category) => (
            <Link
              to="/products"
              className={`foodie-category-card ${category.color}`}
              key={category.name}
            >
              <div className="category-image">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                />
              </div>

              <div className="category-bottom">
                <div>
                  <h3>{category.name}</h3>
                  <p>{category.subtitle}</p>
                </div>
                <span className="category-arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      <section className="foodie-trending-section">
        <div className="foodie-trending-heading">
          <div>
            <h2>
              <span className="trending-fire">🔥</span>
              Trending <span>Items</span>
            </h2>
            <p>Our customers' favourite picks, just for you!</p>
          </div>

          <Link to="/products" className="view-all-link">
            View All <span>→</span>
          </Link>
        </div>

        <div className="foodie-trending-grid">
          {trendingProducts.map((product) => {
            const wishlisted = isWishlisted(product);

            const isNonVeg =
              product.category.toLowerCase().includes("non-veg");

            const isDrink =
              product.category === "Cool Drinks";

            return (
              <article
                className="trending-product-card"
                key={product.id}
              >
                <div className="trending-image-wrap">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        "https://placehold.co/600x400?text=Food+Image";
                    }}
                  />

                  <button
                    type="button"
                    className={`trending-wishlist ${
                      wishlisted ? "active" : ""
                    }`}
                    aria-label="Toggle wishlist"
                    onClick={() => toggleWishlist?.(product)}
                  >
                    {wishlisted ? "❤️" : "♡"}
                  </button>
                </div>

                <div className="trending-product-details">
                  <div className="trending-product-name">
                    {!isDrink && (
                      <span
                        className={`food-type-indicator ${
                          isNonVeg ? "non-veg" : "veg"
                        }`}
                        aria-label={isNonVeg ? "Non vegetarian" : "Vegetarian"}
                      />
                    )}

                    <h3>{product.name}</h3>
                  </div>

                  <div className="trending-rating">
                    <span>★</span>
                    {product.rating}
                    <small>Customer favourite</small>
                  </div>

                  <div className="trending-price">
                    ₹{product.price}
                  </div>

                  <button
                    type="button"
                    className="trending-add-button"
                    onClick={() => addToCart?.(product)}
                  >
                    + Add to Cart
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {trendingProducts.length === 0 && (
          <p className="no-trending-products">
            Trending products will appear here soon.
          </p>
        )}
      </section>

      {/* BOTTOM PROMO */}
      <section className="foodie-bottom-banner">
        <div>
          <span>GOOD FOOD, GOOD MOOD!</span>
          <h2>Your favourite food is just a click away.</h2>
          <p>Freshly prepared. Deliciously delivered.</p>
        </div>

        <Link to="/products" className="bottom-banner-button">
          Explore Menu →
        </Link>
      </section>

    </main>
  );
}

export default Home;
