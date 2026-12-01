
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    // Demo credentials only. Replace with backend authentication
    // before deploying your application.
    if (
      email.trim().toLowerCase() === "sonydunge12345@gmail.com" &&
      password === "Sonydunge12"
    ) {
      localStorage.setItem(
        "foodieAdmin",
        JSON.stringify({
          email: "sonydunge12345@gmail.com",
          name: "Sonydunge12",
        })
      );

      navigate("/admin/dashboard");
    } else {
      setError("Invalid admin email or password.");
    }
  }

  return (
    <div className="admin-login-page">
      <form className="admin-login-card" onSubmit={handleLogin}>
        <div className="admin-login-icon">🍜</div>
        <h2>FoodieExpress</h2>
        <p>Admin Login Portal</p>

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <div className="admin-error">{error}</div>}

        <button type="submit">Login to Dashboard</button>

        <small>Authorized administrators only</small>
      </form>
    </div>
  );
}

export default AdminLogin;
