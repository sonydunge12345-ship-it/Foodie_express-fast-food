
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);

  const isPasswordValid =
    hasMinLength && hasUppercase && hasLowercase;

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!isPasswordValid) {
      setError("Password must have 8 characters, one uppercase and one lowercase letter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    const users = JSON.parse(
      localStorage.getItem("foodieUsers") || "[]"
    );

    const existingUser = users.find(
      (user) => user.email === normalizedEmail
    );

    if (existingUser) {
      setError("This email is already registered. Please log in.");
      return;
    }

    const newUser = {
      name: name.trim(),
      email: normalizedEmail,
      password: password,
    };

    users.push(newUser);

    localStorage.setItem("foodieUsers", JSON.stringify(users));

    alert("Account created successfully! Please log in.");

    navigate("/login");
  }

  return (
    <div className="container py-5">
      <div className="card p-4 mx-auto shadow-sm" style={{ maxWidth: 450 }}>
        <h1 className="mb-4">Create Account</h1>

        <form onSubmit={handleSubmit}>
          <label className="form-label" htmlFor="name">
            Full Name
          </label>
          <input
            id="name"
            className="form-control mb-3"
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label className="form-label" htmlFor="reg-email">
            Email
          </label>
          <input
            id="reg-email"
            className="form-control mb-3"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="form-label" htmlFor="reg-password">
            Password
          </label>
          <input
            id="reg-password"
            className="form-control"
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="small mt-2 mb-3">
            <p className={hasMinLength ? "text-success mb-1" : "text-danger mb-1"}>
              {hasMinLength ? "✓" : "✗"} At least 8 characters
            </p>
            <p className={hasUppercase ? "text-success mb-1" : "text-danger mb-1"}>
              {hasUppercase ? "✓" : "✗"} One uppercase letter (A-Z)
            </p>
            <p className={hasLowercase ? "text-success mb-1" : "text-danger mb-1"}>
              {hasLowercase ? "✓" : "✗"} One lowercase letter (a-z)
            </p>
          </div>

          <label className="form-label" htmlFor="confirm-password">
            Confirm Password
          </label>
          <input
            id="confirm-password"
            className="form-control mb-3"
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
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
            Create Account
          </button>
        </form>

        <p className="mt-3 mb-0">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;