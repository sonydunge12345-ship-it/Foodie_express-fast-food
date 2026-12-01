
import { useState } from "react";
import AppRoutes from "./routes/AppRoutes";
import { products } from "./data/products";

const MAX_ITEM_QUANTITY = 10;

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // Add product to cart with a maximum limit of 10
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        if (existingItem.quantity >= MAX_ITEM_QUANTITY) {
          alert("You can add a maximum of 10 quantities for each item.");
          return prevCart;
        }

        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Update cart quantity
  const updateQuantity = (id, quantity) => {
    if (quantity > MAX_ITEM_QUANTITY) {
      alert("You can add a maximum of 10 quantities for each item.");
      return;
    }

    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Remove product from cart
  const removeFromCart = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  // Add or remove product from wishlist
  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return prevWishlist.filter(
          (item) => item.id !== product.id
        );
      }

      return [...prevWishlist, product];
    });
  };

  return (
    <AppRoutes
      products={products}
      cart={cart}
      wishlist={wishlist}
      addToCart={addToCart}
      updateQuantity={updateQuantity}
      removeFromCart={removeFromCart}
      toggleWishlist={toggleWishlist}
    />
  );
}

export default App;
