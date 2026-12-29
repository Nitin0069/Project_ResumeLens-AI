
import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
import "./Register.scss";

const Register = () => {
  const navigate = useNavigate();

  const { loading, handleRegister } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const cleanUsername = username.trim();
    const cleanEmail = email.trim();

    if (!cleanUsername || !cleanEmail || !password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      await handleRegister({
        username: cleanUsername,
        email: cleanEmail,
        password,
      });

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    }
  };

  return (
    <main className="auth-register-page">

      <div className="auth-register-ring">

        <form
          className="auth-register-card"
          onSubmit={handleSubmit}
        >

          <h2 className="auth-register-brand">
            Resume Lens AI
          </h2>

          <h1>
            Create your account
          </h1>

          <input
            className="auth-register-input"
            type="text"
            name="username"
            placeholder="Username"
            aria-label="Username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            className="auth-register-input"
            type="email"
            name="email"
            placeholder="Email address"
            aria-label="Email address"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className="auth-register-input"
            type="password"
            name="password"
            placeholder="Password"
            aria-label="Password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div
            className="auth-register-error"
            role="alert"
          >
            {error}
          </div>

          <button
            className={`auth-register-button ${
              loading ? "auth-register-button-loading" : ""
            }`}
            type="submit"
            disabled={loading}
            aria-busy={loading}
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>

          <p className="auth-register-footer">
            Already have an account?{" "}
            <Link to="/login">
              Login
            </Link>
          </p>

        </form>

      </div>

    </main>
  );
};

export default Register;
