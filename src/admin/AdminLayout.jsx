import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./Admin.css";

function AdminLayout() {
  const navigate = useNavigate();

  const [isAdmin] = useState(
    Boolean(localStorage.getItem("foodieAdmin"))
  );

  const handleLogout = () => {
    localStorage.removeItem("foodieAdmin");
    navigate("/admin/login");
  };

  if (!isAdmin) {
    return (
      <div className="admin-access-denied">
        <h2>Admin Access Required</h2>
        <button onClick={() => navigate("/admin/login")}>
          Go to Admin Login
        </button>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2>🍜 FoodieExpress</h2>
        <p className="admin-sidebar-label">ADMIN PANEL</p>

        <nav>
          <NavLink to="/admin/dashboard" end>
            🏠 Dashboard
          </NavLink>

          <NavLink to="/admin/analytics">
            📊 Sales Analytics
          </NavLink>

          <NavLink to="/admin/products">
            🍔 Products
          </NavLink>

          <NavLink to="/admin/orders">
            📦 Orders
          </NavLink>

          <NavLink to="/admin/customers">
            👥 Customers
          </NavLink>
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          🚪 Logout
        </button>
      </aside>

      <main className="admin-main">
        <div className="admin-topbar">
          <h3>FoodieExpress Admin</h3>
          <span>Welcome, Admin 👋</span>
        </div>

        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;