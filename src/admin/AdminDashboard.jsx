
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { products } from "../data/products";

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function getOrderDate(order) {
  const value =
    order.createdAt ||
    order.orderDate ||
    order.date ||
    order.timestamp;

  if (!value) return null;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
}

function getItems(order) {
  return order.items || order.cart || order.products || [];
}

function getItemName(item) {
  return (
    item.name ||
    item.productName ||
    item.product?.name ||
    ""
  );
}

function getItemQuantity(item) {
  return Number(item.quantity || 1);
}

function getItemRevenue(item) {
  const quantity = getItemQuantity(item);

  if (item.subtotal != null) {
    return Number(item.subtotal);
  }

  if (item.total != null) {
    return Number(item.total);
  }

  return Number(item.price || item.product?.price || 0) * quantity;
}

function getStatus(order) {
  return String(order.status || "Pending").toLowerCase();
}

function AdminDashboard() {
  const location = useLocation();
  const isAnalyticsPage = location.pathname === "/admin/analytics";

  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);

  // Analytics filters
  const [period, setPeriod] = useState("12months");
  const [statusFilter, setStatusFilter] = useState("all");
  const [salesView, setSalesView] = useState("monthly");
  const [productFilter, setProductFilter] = useState("all");

  useEffect(() => {
    const loadData = () => {
      setOrders(readStorage("foodieOrders"));
      setCustomers(readStorage("foodieUsers"));
    };

    loadData();

    window.addEventListener("storage", loadData);
    window.addEventListener("foodieOrdersUpdated", loadData);

    return () => {
      window.removeEventListener("storage", loadData);
      window.removeEventListener("foodieOrdersUpdated", loadData);
    };
  }, []);

  const totalSales = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  const stats = [
    { title: "Total Products", value: products.length, icon: "🍔" },
    { title: "Total Orders", value: orders.length, icon: "📦" },
    { title: "Total Customers", value: customers.length, icon: "👥" },
    { title: "Total Sales", value: formatCurrency(totalSales), icon: "💰" },
  ];

  // Apply date, status and product filters
  const filteredOrders = useMemo(() => {
    const now = new Date();
    const startDate = new Date(now);

    if (period === "7days") {
      startDate.setDate(now.getDate() - 6);
    } else if (period === "30days") {
      startDate.setDate(now.getDate() - 29);
    } else if (period === "3months") {
      startDate.setMonth(now.getMonth() - 3);
    } else if (period === "6months") {
      startDate.setMonth(now.getMonth() - 6);
    } else if (period === "12months") {
      startDate.setMonth(now.getMonth() - 12);
    } else if (period === "thisyear") {
      startDate.setMonth(0, 1);
      startDate.setHours(0, 0, 0, 0);
    }

    return orders
      .filter((order) => {
        const date = getOrderDate(order);

        if (period !== "all" && (!date || date < startDate || date > now)) {
          return false;
        }

        if (
          statusFilter !== "all" &&
          getStatus(order) !== statusFilter
        ) {
          return false;
        }

        if (productFilter !== "all") {
          return getItems(order).some(
            (item) => getItemName(item) === productFilter
          );
        }

        return true;
      })
      .map((order) => {
        if (productFilter === "all") return order;

        const matchingItems = getItems(order).filter(
          (item) => getItemName(item) === productFilter
        );

        const productRevenue = matchingItems.reduce(
          (sum, item) => sum + getItemRevenue(item),
          0
        );

        return {
          ...order,
          total: productRevenue,
          items: matchingItems,
        };
      });
  }, [orders, period, statusFilter, productFilter]);

  const totalRevenue = filteredOrders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  const averageOrderValue =
    filteredOrders.length > 0
      ? totalRevenue / filteredOrders.length
      : 0;

  // Generate chart buckets
  const chartData = useMemo(() => {
    const datedOrders = filteredOrders
      .map((order) => ({
        order,
        date: getOrderDate(order),
      }))
      .filter((item) => item.date);

    if (datedOrders.length === 0) return [];

    const now = new Date();
    const buckets = [];

    if (salesView === "daily") {
      let start = new Date(now);
      start.setHours(0, 0, 0, 0);

      if (period === "7days") {
        start.setDate(now.getDate() - 6);
      } else if (period === "30days") {
        start.setDate(now.getDate() - 29);
      } else if (period === "3months") {
        start.setDate(now.getDate() - 89);
      } else if (period === "6months") {
        start.setDate(now.getDate() - 179);
      } else if (period === "12months") {
        start.setDate(now.getDate() - 364);
      } else if (period === "thisyear") {
        start = new Date(now.getFullYear(), 0, 1);
      } else {
        const earliest = Math.min(
          ...datedOrders.map((item) => item.date.getTime())
        );
        start = new Date(earliest);
        start.setHours(0, 0, 0, 0);
      }

      const days = Math.min(
        Math.floor((now - start) / 86400000) + 1,
        365
      );

      for (let i = 0; i < days; i++) {
        const date = new Date(start);
        date.setDate(start.getDate() + i);

        buckets.push({
          key: date.toDateString(),
          label: date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          }),
          sales: 0,
        });
      }
    } else if (salesView === "weekly") {
      const earliest = period === "all"
        ? new Date(Math.min(...datedOrders.map((item) => item.date.getTime())))
        : new Date(now);

      if (period !== "all") {
        if (period === "7days") earliest.setDate(now.getDate() - 6);
        else if (period === "30days") earliest.setDate(now.getDate() - 29);
        else if (period === "3months") earliest.setDate(now.getDate() - 89);
        else if (period === "6months") earliest.setDate(now.getDate() - 179);
        else if (period === "12months") earliest.setDate(now.getDate() - 364);
        else if (period === "thisyear") earliest.setMonth(0, 1);
      }

      earliest.setHours(0, 0, 0, 0);
      earliest.setDate(earliest.getDate() - earliest.getDay());

      const cursor = new Date(earliest);

      while (cursor <= now) {
        const start = new Date(cursor);
        const end = new Date(cursor);
        end.setDate(end.getDate() + 7);

        buckets.push({
          key: start.toDateString(),
          label: start.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          }),
          start,
          end,
          sales: 0,
        });

        cursor.setDate(cursor.getDate() + 7);

        if (buckets.length >= 100) break;
      }
    } else {
      let earliest;

      if (period === "all") {
        earliest = new Date(
          Math.min(...datedOrders.map((item) => item.date.getTime()))
        );
      } else if (period === "thisyear") {
        earliest = new Date(now.getFullYear(), 0, 1);
      } else {
        earliest = new Date(now);

        const months = {
          "7days": 1,
          "30days": 1,
          "3months": 3,
          "6months": 6,
          "12months": 12,
        }[period] || 12;

        earliest.setMonth(now.getMonth() - months + 1, 1);
      }

      const cursor = new Date(
        earliest.getFullYear(),
        earliest.getMonth(),
        1
      );

      while (cursor <= now) {
        buckets.push({
          key: `${cursor.getFullYear()}-${cursor.getMonth()}`,
          label: cursor.toLocaleDateString("en-IN", {
            month: "short",
            year: "2-digit",
          }),
          year: cursor.getFullYear(),
          month: cursor.getMonth(),
          sales: 0,
        });

        cursor.setMonth(cursor.getMonth() + 1);

        if (buckets.length >= 120) break;
      }
    }

    datedOrders.forEach(({ order, date }) => {
      let bucket;

      if (salesView === "daily") {
        bucket = buckets.find(
          (item) => item.key === date.toDateString()
        );
      } else if (salesView === "weekly") {
        bucket = buckets.find(
          (item) => date >= item.start && date < item.end
        );
      } else {
        bucket = buckets.find(
          (item) =>
            item.year === date.getFullYear() &&
            item.month === date.getMonth()
        );
      }

      if (bucket) {
        bucket.sales += Number(order.total || 0);
      }
    });

    return buckets;
  }, [filteredOrders, period, salesView]);

  const maxSales = Math.max(
    ...chartData.map((item) => item.sales),
    1
  );

  // Best-selling products from filtered orders
  const bestSellingProducts = useMemo(() => {
    const sales = {};

    filteredOrders.forEach((order) => {
      getItems(order).forEach((item) => {
        const name = getItemName(item);
        if (!name) return;

        sales[name] = (sales[name] || 0) + getItemQuantity(item);
      });
    });

    return Object.entries(sales)
      .map(([name, quantity]) => ({ name, quantity }))
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 10);
  }, [filteredOrders]);

  // SALES ANALYTICS PAGE
  if (isAnalyticsPage) {
    return (
      <div className="admin-content">
        <div className="admin-dashboard-heading">
          <h2>📊 Sales Analytics</h2>
          <p>Analyze your FoodieExpress business performance.</p>
        </div>

        {/* FILTERS */}
        <section className="admin-section">
          <h3>🔎 Analytics Filters</h3>

          <div className="analytics-filters">
            <div>
              <label>Time Period</label>
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
              >
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="12months">Last 12 Months</option>
                <option value="thisyear">This Year</option>
                <option value="all">All Time</option>
              </select>
            </div>

            <div>
              <label>Order Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Orders</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <div>
              <label>Sales View</label>
              <select
                value={salesView}
                onChange={(e) => setSalesView(e.target.value)}
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div>
              <label>Product</label>
              <select
                value={productFilter}
                onChange={(e) => setProductFilter(e.target.value)}
              >
                <option value="all">All Products</option>
                {products.map((product) => (
                  <option key={product.id} value={product.name}>
                    {product.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              className="analytics-reset-btn"
              onClick={() => {
                setPeriod("12months");
                setStatusFilter("all");
                setSalesView("monthly");
                setProductFilter("all");
              }}
            >
              ↻ Reset Filters
            </button>
          </div>
        </section>

        {/* SUMMARY CARDS */}
        <div className="admin-analytics-summary">
          <div>
            <span>Total Revenue</span>
            <h2>{formatCurrency(totalRevenue)}</h2>
          </div>

          <div>
            <span>Total Orders</span>
            <h2>{filteredOrders.length}</h2>
          </div>

          <div>
            <span>Average Order Value</span>
            <h2>{formatCurrency(averageOrderValue)}</h2>
          </div>
        </div>

        {/* SALES CHART */}
        <section className="admin-section">
          <div className="admin-section-heading">
            <div>
              <h3>📈 Sales Performance</h3>
              <p>Sales based on your selected filters.</p>
            </div>
          </div>

          {chartData.length === 0 ? (
            <p className="admin-empty-message">
              No dated sales records found for these filters.
            </p>
          ) : (
            <div className="admin-chart-card">
              <div className="admin-bar-chart">
                {chartData.map((item) => (
                  <div
                    className="admin-chart-column"
                    key={item.key}
                  >
                    <span className="admin-chart-value">
                      {formatCurrency(item.sales)}
                    </span>

                    <div className="admin-chart-track">
                      <div
                        className="admin-chart-bar"
                        style={{
                          height: `${(item.sales / maxSales) * 100}%`,
                        }}
                      />
                    </div>

                    <span className="admin-chart-label">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* BEST SELLING PRODUCTS */}
        <section className="admin-section">
          <h3>🔥 Best Selling Products</h3>

          {bestSellingProducts.length === 0 ? (
            <p className="admin-empty-message">
              No product sales data available for these filters.
            </p>
          ) : (
            <div className="admin-best-sellers">
              {bestSellingProducts.map((item, index) => (
                <div
                  className="admin-best-seller-row"
                  key={item.name}
                >
                  <span>{index + 1}</span>
                  <strong>{item.name}</strong>
                  <b>{item.quantity} sold</b>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* FILTERED ORDERS */}
        <section className="admin-section">
          <h3>📦 Filtered Orders</h3>

          {filteredOrders.length === 0 ? (
            <p className="admin-empty-message">
              No orders match your selected filters.
            </p>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOrders.map((order, index) => (
                    <tr key={order.id || index}>
                      <td>#{order.id || index + 1}</td>
                      <td>
                        {order.customerName ||
                          order.name ||
                          order.customer?.name ||
                          "Customer"}
                      </td>
                      <td>
                        {getOrderDate(order)?.toLocaleDateString("en-IN") || "—"}
                      </td>
                      <td>
                        <span className="admin-status">
                          {order.status || "Pending"}
                        </span>
                      </td>
                      <td>{formatCurrency(order.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    );
  }

  // NORMAL DASHBOARD PAGE
  return (
    <div className="admin-content">
      <div className="admin-dashboard-heading">
        <h2>Dashboard Overview</h2>
        <p>Welcome to your FoodieExpress management dashboard.</p>
      </div>

      <div className="admin-stats">
        {stats.map((item) => (
          <div className="admin-stat-card" key={item.title}>
            <span>{item.icon}</span>
            <div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          </div>
        ))}
      </div>

      <section className="admin-section">
        <h3>📦 Recent Orders</h3>

        {orders.length === 0 ? (
          <p className="admin-empty-message">No orders available yet.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {[...orders].reverse().slice(0, 5).map((order, index) => (
                  <tr key={order.id || index}>
                    <td>#{order.id || index + 1}</td>
                    <td>
                      {order.customerName ||
                        order.name ||
                        order.customer?.name ||
                        "Customer"}
                    </td>
                    <td>
                      {getOrderDate(order)?.toLocaleDateString("en-IN") || "—"}
                    </td>
                    <td>{formatCurrency(order.total)}</td>
                    <td>
                      <span className="admin-status">
                        {order.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="admin-welcome-card">
        <h3>Manage Your Food Business 🍜</h3>
        <p>
          Manage your food products, monitor orders and keep track
          of your registered customers from one place.
        </p>
      </div>
    </div>
  );
}

export default AdminDashboard;
