
import { useOutletContext } from "react-router-dom";

function ProductCard({ product }) {
  const {
    addToCart,
    wishlist = [],
    toggleWishlist,
  } = useOutletContext();

  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  return (
    <div className="foodie-product-card">
      <style>{`
        .foodie-product-card {
          width: 100%;
          height: 100%;
          background: #fff;
          border: 1px solid #eee;
          border-radius: 15px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: transform 0.3s ease,
                      box-shadow 0.3s ease,
                      border-color 0.3s ease;
        }

        .foodie-product-card:hover {
          transform: translateY(-8px);
          border-color: #f47b20;
          box-shadow: 0 12px 28px rgba(244,123,32,0.18);
        }

        .foodie-product-image-wrapper {
          width: 100%;
          height: 190px;
          position: relative;
          overflow: hidden;
          background: #fff3e8;
        }

        .foodie-product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }

        .foodie-product-card:hover .foodie-product-image {
          transform: scale(1.08);
        }

        .foodie-featured-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: #f47b20;
          color: white;
          padding: 6px 11px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
        }

        .foodie-wishlist-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 35px;
          height: 35px;
          border: none;
          border-radius: 50%;
          background: white;
          color: #555;
          font-size: 23px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .foodie-wishlist-btn:hover {
          background: #f47b20;
          color: white;
          transform: scale(1.12);
        }

        .foodie-wishlist-btn.wishlisted {
          color: #e53935;
        }

        .foodie-product-details {
          padding: 15px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .foodie-product-details h3 {
          font-size: 17px;
          font-weight: 700;
          color: #292929;
          margin: 0 0 7px;
          transition: color 0.3s ease;
        }

        .foodie-product-card:hover .foodie-product-details h3 {
          color: #f47b20;
        }

        .foodie-product-category {
          color: #888;
          font-size: 13px;
          margin-bottom: 7px;
        }

        .foodie-product-description {
          color: #666;
          font-size: 13px;
          line-height: 1.5;
          margin-bottom: 12px;
        }

        .foodie-product-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
          margin-bottom: 13px;
        }

        .foodie-product-price {
          color: #f47b20;
          font-size: 19px;
          font-weight: 700;
        }

        .foodie-product-rating {
          color: #555;
          font-size: 13px;
        }

        .foodie-add-cart-btn {
          width: 100%;
          padding: 11px;
          border: none;
          border-radius: 8px;
          background: #f47b20;
          color: white;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .foodie-add-cart-btn:hover {
          background: #d85f0d;
          transform: translateY(-2px);
          box-shadow: 0 5px 12px rgba(244,123,32,0.25);
        }

        .foodie-add-cart-btn:active {
          transform: scale(0.97);
        }

        @media (max-width: 768px) {
          .foodie-product-image-wrapper {
            height: 160px;
          }

          .foodie-product-details {
            padding: 12px;
          }

          .foodie-product-details h3 {
            font-size: 15px;
          }
        }

        @media (max-width: 480px) {
          .foodie-product-image-wrapper {
            height: 135px;
          }

          .foodie-product-price {
            font-size: 16px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .foodie-product-card,
          .foodie-product-image,
          .foodie-wishlist-btn,
          .foodie-add-cart-btn {
            transition: none;
          }
        }
      `}</style>

      <div className="foodie-product-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="foodie-product-image"
          loading="lazy"
        />

        {product.featured && (
          <span className="foodie-featured-badge">
            Trending
          </span>
        )}

        <button
          type="button"
          className={`foodie-wishlist-btn ${
            isWishlisted ? "wishlisted" : ""
          }`}
          onClick={() => toggleWishlist?.(product)}
          aria-label="Toggle wishlist"
        >
          {isWishlisted ? "♥" : "♡"}
        </button>
      </div>

      <div className="foodie-product-details">
        <h3>{product.name}</h3>

        <p className="foodie-product-category">
          {product.category}
        </p>

        <p className="foodie-product-description">
          {product.description}
        </p>

        <div className="foodie-product-info">
          <span className="foodie-product-price">
            ₹{product.price}
          </span>

          <span className="foodie-product-rating">
            ⭐ {product.rating}
          </span>
        </div>

        <button
          type="button"
          className="foodie-add-cart-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
