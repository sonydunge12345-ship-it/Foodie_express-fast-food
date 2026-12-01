
import { Link } from "react-router-dom";

function MyOrders() {
  const user = JSON.parse(
    localStorage.getItem("foodieLoggedInUser") || "null"
  );

  let allOrders = [];

  try {
    allOrders = JSON.parse(
      localStorage.getItem("foodieOrders") || "[]"
    );
  } catch {
    allOrders = [];
  }

  const myOrders = user
    ? allOrders
        .filter(
          (order) =>
            order.email?.toLowerCase() === user.email?.toLowerCase()
        )
        .reverse()
    : [];

  if (!user) {
    return (
      <div className="container py-5 text-center">
        <h2>Please Login</h2>
        <p>Login to view your orders.</p>
        <Link to="/login" className="btn btn-dark">
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="mb-2">My Orders</h2>
      <p className="text-muted">
        View and track all your FoodieExpress orders.
      </p>

      {myOrders.length === 0 ? (
        <div className="text-center py-5">
          <h4>No orders found</h4>
          <p>You haven't placed any orders yet.</p>
          <Link to="/products" className="btn btn-dark">
            Order Food
          </Link>
        </div>
      ) : (
        <div className="buyer-orders-list">
          {myOrders.map((order) => (
            <div className="card p-4 mb-4" key={order.id}>
              <div className="d-flex justify-content-between flex-wrap gap-2">
                <div>
                  <h5>Order #{order.id}</h5>
                  <small className="text-muted">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleString("en-IN")
                      : "Date unavailable"}
                  </small>
                </div>

                <span className="badge bg-warning text-dark align-self-start">
                  {order.status || "Pending"}
                </span>
              </div>

              <hr />

              {order.items?.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="d-flex justify-content-between mb-2"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <strong>
                    ₹
                    {Number(
                      item.subtotal ??
                      Number(item.price || 0) * Number(item.quantity || 1)
                    ).toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}

              <hr />

              <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                <h5 className="mb-0">
                  Total: ₹{Number(order.total || 0).toLocaleString("en-IN")}
                </h5>

                <div className="d-flex flex-wrap gap-2">
                  <Link
                    to={`/track-order/${encodeURIComponent(order.id)}`}
                    className="btn btn-outline-dark"
                  >
                    Track Order
                  </Link>

                  <Link
                    to={`/invoice/${encodeURIComponent(order.id)}`}
                    className="btn btn-dark"
                  >
                    View Invoice
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
