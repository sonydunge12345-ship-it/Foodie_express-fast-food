
import { useState } from "react";
import { Link, useNavigate, useOutletContext } from "react-router-dom";

function Checkout() {
  const { cart, removeFromCart } = useOutletContext();
  const navigate = useNavigate();

  const loggedInUser = JSON.parse(
    localStorage.getItem("foodieLoggedInUser") || "null"
  );

  const [fullName, setFullName] = useState(loggedInUser?.name || "");
  const [email, setEmail] = useState(loggedInUser?.email || "");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState("");
  const [phone, setPhone] = useState("");

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  function validateForm() {
    const newErrors = {};

    // Full name validation
    if (!/^[A-Za-z][A-Za-z\s.'-]{2,49}$/.test(fullName.trim())) {
      newErrors.fullName = "Enter a valid name with at least 3 letters.";
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    // Phone validation (Indian 10-digit mobile number)
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }

    // Address validation
    const cleanAddress = address.trim();
    const addressWords = cleanAddress.split(/\s+/);

    if (
      cleanAddress.length < 10 ||
      addressWords.length < 3 ||
      !/[A-Za-z]/.test(cleanAddress) ||
      !/\d/.test(cleanAddress) ||
      /^[a-z]+$/i.test(cleanAddress)
    ) {
      newErrors.address =
        "Enter a complete address with house/flat number, street and area. Example: H.No 12-3, Kukatpally Main Road, Hyderabad.";
    }

    // City validation
    if (!/^[A-Za-z][A-Za-z\s.-]{1,49}$/.test(city.trim())) {
      newErrors.city = "Enter a valid city name.";
    }

    // State validation
    if (!/^[A-Za-z][A-Za-z\s.-]{1,49}$/.test(state.trim())) {
      newErrors.state = "Enter a valid state name.";
    }

    // Indian PIN code validation
    if (!/^[1-9][0-9]{5}$/.test(pincode.trim())) {
      newErrors.pincode = "Enter a valid 6-digit PIN code.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (cart.length === 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const existingOrders = JSON.parse(
        localStorage.getItem("foodieOrders") || "[]"
      );

      const orderItems = cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        subtotal: Number(item.price) * Number(item.quantity),
        image: item.image || "",
      }));

      const newOrder = {
        id: `FE${Date.now()}`,
        customerName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        address: `${address.trim()}, ${city.trim()}, ${state.trim()} - ${pincode.trim()}`,
        items: orderItems,
        total,
        status: "Pending",
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "foodieOrders",
        JSON.stringify([...existingOrders, newOrder])
      );

      cart.forEach((item) => removeFromCart(item.id));

      window.dispatchEvent(
        new Event("foodieOrdersUpdated")
      );

      alert(`Order placed successfully! Order ID: ${newOrder.id}`);

      navigate("/my-orders");
    } catch (error) {
      console.error("Order error:", error);
      alert("Unable to place your order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h2>Your cart is empty.</h2>
        <Link to="/products" className="btn btn-dark">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1>Checkout</h1>
      <p className="text-muted">
        Enter your correct delivery details to place your order.
      </p>

      <div className="row g-4 mt-2">
        <div className="col-md-7">
          <form className="card p-4" onSubmit={handleSubmit} noValidate>
            <h4 className="mb-4">Delivery Information</h4>

            <label className="form-label" htmlFor="full-name">
              Full Name
            </label>
            <input
              id="full-name"
              className="form-control"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
            />
            {errors.fullName && (
              <small className="text-danger mb-3">{errors.fullName}</small>
            )}

            <label className="form-label mt-3" htmlFor="checkout-email">
              Email
            </label>
            <input
              id="checkout-email"
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
            {errors.email && (
              <small className="text-danger mb-3">{errors.email}</small>
            )}

            <label className="form-label mt-3" htmlFor="phone">
              Mobile Number
            </label>
            <input
              id="phone"
              type="tel"
              maxLength={10}
              className="form-control"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="Enter 10-digit mobile number"
            />
            {errors.phone && (
              <small className="text-danger mb-3">{errors.phone}</small>
            )}

            <label className="form-label mt-3" htmlFor="address">
              House / Flat Number, Street and Area
            </label>
            <textarea
              id="address"
              className="form-control"
              rows="3"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Example: H.No 12-3, Kukatpally Main Road, Near Metro Station"
            />
            {errors.address && (
              <small className="text-danger mb-3">{errors.address}</small>
            )}

            <label className="form-label mt-3" htmlFor="city">
              City
            </label>
            <input
              id="city"
              className="form-control"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city"
            />
            {errors.city && (
              <small className="text-danger mb-3">{errors.city}</small>
            )}

            <label className="form-label mt-3" htmlFor="state">
              State
            </label>
            <input
              id="state"
              className="form-control"
              value={state}
              onChange={(e) => setState(e.target.value)}
              placeholder="Enter state"
            />
            {errors.state && (
              <small className="text-danger mb-3">{errors.state}</small>
            )}

            <label className="form-label mt-3" htmlFor="pincode">
              PIN Code
            </label>
            <input
              id="pincode"
              className="form-control"
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
              placeholder="Enter 6-digit PIN code"
            />
            {errors.pincode && (
              <small className="text-danger mb-3">{errors.pincode}</small>
            )}

            <button
              type="submit"
              className="btn btn-dark w-100 mt-4"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Placing Order..." : "Place Order"}
            </button>
          </form>
        </div>

        <div className="col-md-5">
          <div className="card p-4">
            <h4>Order Summary</h4>

            {cart.map((item) => (
              <div
                key={item.id}
                className="d-flex justify-content-between mb-3"
              >
                <span>{item.name} × {item.quantity}</span>
                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            ))}

            <hr />

            <h4>
              Total: ₹{total.toLocaleString("en-IN")}
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
