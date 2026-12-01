
import { Link, useParams } from "react-router-dom";

function Invoice() {
  const { id } = useParams();

  const user = JSON.parse(
    localStorage.getItem("foodieLoggedInUser") || "null"
  );

  let orders = [];

  try {
    orders = JSON.parse(
      localStorage.getItem("foodieOrders") || "[]"
    );
  } catch {
    orders = [];
  }

  const order = orders.find(
    (item) => String(item.id) === String(id)
  );

  const belongsToUser =
    order &&
    user &&
    order.email?.toLowerCase() === user.email?.toLowerCase();

  if (!user || !belongsToUser) {
    return (
      <div className="container py-5 text-center">
        <h3>Invoice not found</h3>
        <Link to="/my-orders" className="btn btn-dark">
          Back to My Orders
        </Link>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container py-5">
      <div className="invoice-container card p-4 p-md-5">
        <div className="d-flex justify-content-between flex-wrap gap-3">
          <div>
            <h2 className="fw-bold">
              Foodie<span style={{ color: "#f47b20" }}>Express</span>
            </h2>
            <p className="text-muted">
              Fast Food · Fresh · Delivered
            </p>
          </div>

          <div className="text-md-end">
            <h3>INVOICE</h3>
            <p className="mb-1">Invoice: INV-{order.id}</p>
            <p className="mb-1">Order: #{order.id}</p>
            <p className="mb-1">
              Date:{" "}
              {order.createdAt
                ? new Date(order.createdAt).toLocaleDateString("en-IN")
                : "Not available"}
            </p>
          </div>
        </div>

        <hr />

        <div className="row my-3">
          <div className="col-md-6">
            <h5>Bill To</h5>
            <p className="mb-1">{order.customerName}</p>
            <p className="mb-1">{order.email}</p>
            <p>{order.address}</p>
          </div>

          <div className="col-md-6 text-md-end">
            <h5>Order Information</h5>
            <p className="mb-1">
              Status: {order.status || "Pending"}
            </p>
            <p className="mb-1">
              Payment: Demo order – payment not collected
            </p>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-bordered">
            <thead className="table-light">
              <tr>
                <th>Food Item</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
              </tr>
            </thead>

            <tbody>
              {(order.items || []).map((item, index) => {
                const quantity = Number(item.quantity || 1);
                const price = Number(item.price || 0);
                const subtotal =
                  Number(item.subtotal ?? price * quantity);

                return (
                  <tr key={`${item.id}-${index}`}>
                    <td>{item.name}</td>
                    <td>₹{price.toLocaleString("en-IN")}</td>
                    <td>{quantity}</td>
                    <td>
                      ₹{subtotal.toLocaleString("en-IN")}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="text-end mt-3">
          <h4>
            Grand Total: ₹
            {Number(order.total || 0).toLocaleString("en-IN")}
          </h4>
        </div>

        <hr />

        <div className="text-center mt-3">
          <h5>Thank you for ordering with FoodieExpress!</h5>
          <p className="text-muted">
            We hope you enjoy your delicious food.
          </p>
        </div>

        <div className="d-flex justify-content-center gap-2 mt-4 invoice-actions">
          <button
            className="btn btn-dark"
            onClick={handlePrint}
          >
            🖨️ Print / Save PDF
          </button>

          <Link to="/my-orders" className="btn btn-outline-dark">
            Back to My Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Invoice;
