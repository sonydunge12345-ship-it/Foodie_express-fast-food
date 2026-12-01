
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const normalizedEmail = email.trim().toLowerCase();

    const users = JSON.parse(
      localStorage.getItem("foodieUsers") || "[]"
    );

    const loggedInUser = users.find(
      (user) =>
        user.email === normalizedEmail &&
        user.password === password
    );

    if (!loggedInUser) {
      setError("Invalid email or password. Please try again.");
      return;
    }

    // Save logged-in user
    localStorage.setItem(
      "foodieLoggedInUser",
      JSON.stringify({
        name: loggedInUser.name,
        email: loggedInUser.email,
      })
    );
    window.dispatchEvent(new Event("foodieAuthChanged"));
    alert(`Welcome back, ${loggedInUser.name}!`);

    // Redirect to homepage
    navigate("/");
  }

  return (
    <div className="container py-5">
      <div
        className="card p-4 mx-auto shadow-sm"
        style={{ maxWidth: 450 }}
      >
        <h1 className="mb-4">Login</h1>

        <form onSubmit={handleSubmit}>
          <label className="form-label" htmlFor="login-email">
            Email
          </label>

          <input
            id="login-email"
            type="email"
            className="form-control mb-3"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="form-label" htmlFor="login-password">
            Password
          </label>

          <input
            id="login-password"
            type="password"
            className="form-control mb-3"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <div className="alert alert-danger py-2" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-dark w-100"
          >
            Login
          </button>
        </form>

        <p className="mt-3 mb-0">
          Don't have an account?{" "}
          <Link to="/register">Create Account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;