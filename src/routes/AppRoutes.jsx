
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout.jsx";
import Home from "../pages/Home.jsx";
import Products from "../pages/Products.jsx";
import ProductDetails from "../pages/ProductDetails.jsx";
import Cart from "../pages/Cart.jsx";
import Wishlist from "../pages/Wishlist.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import Checkout from "../pages/Checkout.jsx";

import MyOrders from "../pages/MyOrders.jsx";
import OrderTracking from "../pages/OrderTracking.jsx";
import Invoice from "../pages/Invoice.jsx";

import AdminLogin from "../admin/AdminLogin";
import AdminLayout from "../admin/AdminLayout";
import AdminDashboard from "../admin/AdminDashboard";
import AdminProducts from "../admin/AdminProducts";
import AdminOrders from "../admin/AdminOrders";
import AdminCustomers from "../admin/AdminCustomers";

function AppRoutes(props) {
  return (
    <BrowserRouter>
      <Routes>
        {/* Customer routes */}
        <Route element={<MainLayout {...props} />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/checkout" element={<Checkout />} />

          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/track-order/:id" element={<OrderTracking />} />
          <Route path="/invoice/:id" element={<Invoice />} />
        </Route>

        {/* Admin routes */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="analytics" element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="customers" element={<AdminCustomers />} />
        </Route>

        {/* 404 */}
        <Route
          path="*"
          element={
            <div className="container py-5 text-center">
              <h1>404 - Page Not Found</h1>
              <a href="/" className="btn btn-primary">
                Go Home
              </a>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
