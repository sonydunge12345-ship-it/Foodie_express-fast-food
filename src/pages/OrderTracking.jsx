
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const trackingSteps = [
  "Pending",
  "Confirmed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
];

function readOrders() {
  try {
    return JSON.parse(localStorage.getItem("foodieOrders") || "[]");
  } catch {
    return [];
  }
}

function OrderTracking() {
  const { id } = useParams();
  const [orders, setOrders] = useState(readOrders);

  useEffect(() => {
    const refreshOrders = () => setOrders(readOrders());

    window.addEventListener("storage", refreshOrders);
    window.addEventListener("foodieOrdersUpdated", refreshOrders);

    return () => {
      window.removeEventListener("storage", refreshOrders);
      window.removeEventListener("foodieOrdersUpdated", refreshOrders);
    };
  }, []);

  const user = JSON.parse(
    localStorage.getItem("foodieLoggedInUser") || "null"
  );

  const order = orders.find(
    (item) => String(item.id) === String(id)
  );

  const belongsToUser =
    order &&
    user &&
    order.email?.toLowerCase() === user.email?.toLowerCase();

  if (!user) {
    return (
      <div className="container py-5 text-center">
        <h3>Please login to track your order.</h3>
        <Link to="/login" className="btn btn-dark">
          Login
        </Link>
      </div>
    );
  }

  if (!belongsToUser) {
    return (
      <div className="container py-5 text-center">
        <h3>Order not found</h3>
        <p>This order is not available in your account.</p>
        <Link to="/my-orders" className="btn btn-dark">
          Back to My Orders
        </Link>
      </div>
    );
  }

  const currentStatus = order.status || "Pending";
  const currentIndex = trackingSteps.indexOf(currentStatus);

  return (
    <div className="container py-5">
      <h2>Track Your Order</h2>
      <p className="text-muted">
        Order ID: #{order.id}
      </p>

      <div className="card p-4 mt-4">
        <h4>Delivery Status</h4>

        {currentStatus === "Cancelled" ? (
          <div className="alert alert-danger mt-3">
            Your order has been cancelled.
          </div>
        ) : (
          <div className="tracking-timeline mt-4">
            {trackingSteps.map((step, index) => {
              const completed =
                currentIndex >= 0 && index <= currentIndex;

              return (
                <div
                  className={`tracking-step ${
                    completed ? "completed" : ""
                  }`}
                  key={step}
                >
                  <div className="tracking-circle">
                    {completed ? "✓" : index + 1}
                  </div>

                  <div className="tracking-step-content">
                    <h5>{step}</h5>
                    <p>
                      {index === 0 && "Your order has been received."}
                      {index === 1 && "Your order has been confirmed."}
                      {index === 2 && "Your food is being prepared."}
                      {index === 3 && "Your order is on its way."}
                      {index === 4 && "Your order has been delivered."}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <hr />

        <h5>Current Status: {currentStatus}</h5>
        <p>
          Total Amount: ₹
          {Number(order.total || 0).toLocaleString("en-IN")}
        </p>

        <div className="d-flex flex-wrap gap-2">
          <Link
            to={`/invoice/${encodeURIComponent(order.id)}`}
            className="btn btn-dark"
          >
            View Invoice
          </Link>

          <Link to="/my-orders" className="btn btn-outline-dark">
            Back to My Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderTracking;
