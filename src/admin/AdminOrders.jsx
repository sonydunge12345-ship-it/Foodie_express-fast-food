
import { useEffect, useState } from "react";

function readOrders() {
  try {
    return JSON.parse(localStorage.getItem("foodieOrders") || "[]");
  } catch {
    return [];
  }
}

function AdminOrders() {
  const [orders, setOrders] = useState(readOrders);

  useEffect(() => {
    const refreshOrders = () => {
      setOrders(readOrders());
    };

    window.addEventListener("storage", refreshOrders);
    window.addEventListener("foodieOrdersUpdated", refreshOrders);

    return () => {
      window.removeEventListener("storage", refreshOrders);
      window.removeEventListener("foodieOrdersUpdated", refreshOrders);
    };
  }, []);

  function updateStatus(id, status) {
    const updatedOrders = orders.map((order) =>
      String(order.id) === String(id)
        ? { ...order, status }
        : order
    );

    localStorage.setItem(
      "foodieOrders",
      JSON.stringify(updatedOrders)
    );

    setOrders(updatedOrders);

    window.dispatchEvent(
      new Event("foodieOrdersUpdated")
    );
  }

  return (
    <div className="admin-content">
      <h2>Manage Orders</h2>
      <p>View customer orders and update delivery progress.</p>

      {orders.length === 0 ? (
        <p className="admin-empty">
          No orders found yet.
        </p>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Products</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>

                  <td>
                    {order.customerName || order.name || "Customer"}
                    <br />
                    <small>{order.email}</small>
                  </td>

                  <td>
                    {(order.items || []).map((item, index) => (
                      <div key={`${item.id}-${index}`}>
                        {item.name} × {item.quantity}
                      </div>
                    ))}
                  </td>

                  <td>
                    ₹{Number(order.total || 0).toLocaleString("en-IN")}
                  </td>

                  <td>{order.status || "Pending"}</td>

                  <td>
                    <select
                      value={order.status || "Pending"}
                      onChange={(e) =>
                        updateStatus(order.id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Out for Delivery">
                        Out for Delivery
                      </option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminOrders;
