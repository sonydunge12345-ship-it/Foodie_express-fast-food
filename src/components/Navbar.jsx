
import { useState, useEffect } from "react";
import {
  Link,
  useLocation,
  useNavigate
} from "react-router-dom";

import "./Navbar.css";

const categories = [
  "All Items",
  "Veg Noodles",
  "Non-Veg Noodles",
  "Veg Fried Rice",
  "Non-Veg Fried Rice",
  "Manchurian",
  "Cool Drinks",
];

function Navbar({ cart = [], wishlist = [] }) {
  const [search, setSearch] = useState("");
  const [loggedInUser, setLoggedInUser] = useState(() => {
    return JSON.parse(
      localStorage.getItem("foodieLoggedInUser") || "null"
    );
  });

  const location = useLocation();
  const navigate = useNavigate();

  // Update login information
  useEffect(() => {
    const updateUser = () => {
      setLoggedInUser(
        JSON.parse(
          localStorage.getItem("foodieLoggedInUser") || "null"
        )
      );
    };

    window.addEventListener("foodieAuthChanged", updateUser);

    return () => {
      window.removeEventListener("foodieAuthChanged", updateUser);
    };
  }, []);

  // Check active page
  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    if (path === "/products") {
      return location.pathname === "/products";
    }

    return location.pathname === path ||
      location.pathname.startsWith(path + "/");
  };

  // Logout
  function handleLogout() {
    localStorage.removeItem("foodieLoggedInUser");
    setLoggedInUser(null);

    window.dispatchEvent(new Event("foodieAuthChanged"));

    alert("Logged out successfully!");
    navigate("/");
  }

  // Search
  function handleSearch(event) {
    event.preventDefault();

    navigate(
      `/products${
        search.trim()
          ? `?search=${encodeURIComponent(search.trim())}`
          : ""
      }`
    );
  }

  const params = new URLSearchParams(location.search);
  const selectedCategory = params.get("category") || "All Items";

  return (
    <header className="foodie-header">

      {/* MAIN NAVBAR */}
      <div className="foodie-header-main">

        {/* LOGO */}
        <Link to="/" className="foodie-brand">
          <span className="foodie-logo-icon">🍜</span>

          <span className="foodie-brand-text">
            <strong>
              Foodie<span>Express</span>
            </strong>
            <small>Fast Food · Fresh · Delivered</small>
          </span>
        </Link>

        {/* SEARCH */}
        <form className="foodie-search" onSubmit={handleSearch}>
          <span>⌕</span>

          <input
            type="search"
            placeholder="Search noodles, fried rice, Manchurian..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <button type="submit">Search</button>
        </form>

        {/* NAVIGATION LINKS */}
        <nav className="foodie-header-actions">

          <Link
            to="/"
            className={`foodie-action ${isActive("/") ? "active" : ""}`}
          >
            Home
          </Link>

          <Link
            to="/wishlist"
            className={`foodie-action ${
              isActive("/wishlist") ? "active" : ""
            }`}
          >
            ♡ Wishlist
            <b>{wishlist.length}</b>
          </Link>

          <Link
            to="/cart"
            className={`foodie-action ${
              isActive("/cart") ? "active" : ""
            }`}
          >
            🛒 Cart
            <b>
              {cart.reduce(
                (total, item) => total + (item.quantity || 1),
                0
              )}
            </b>
          </Link>
          <Link to="/my-orders" className="foodie-action">
  📦 My Orders
</Link>

          {loggedInUser ? (
            <>
              <span className="foodie-user-name">
                👤 Hi, {loggedInUser.name}
              </span>

              <button
                type="button"
                className="foodie-login"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className={`foodie-login ${
                isActive("/login") ? "active" : ""
              }`}
            >
              Login
            </Link>
          )}

        </nav>
      </div>

      {/* FOOD CATEGORY NAVBAR */}
      <nav className="foodie-category-bar">
        <div className="foodie-category-inner">

          {categories.map((category, index) => {
            const active =
              location.pathname === "/products" &&
              (index === 0
                ? !params.has("category")
                : selectedCategory === category);

            return (
              <Link
                key={category}
                to={
                  index === 0
                    ? "/products"
                    : `/products?category=${encodeURIComponent(category)}`
                }
                className={`foodie-category ${
                  active ? "active" : ""
                }`}
              >
                {category}
              </Link>
            );
          })}

        </div>
      </nav>

    </header>
  );
}

export default Navbar;
