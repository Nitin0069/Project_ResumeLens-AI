
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import "../auth.form.scss";

function Login() {
  const navigate = useNavigate();
  const { loading, handleLogin } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await handleLogin({
        email: email.trim(),
        password
      });

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid email or password. Please try again."
      );
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-login">
        <div className="auth-ring">
          <form className="auth-card" onSubmit={handleSubmit}>
            <h2 className="auth-brand">
              Resume Lens <span>AI</span>
            </h2>

            <div className="auth-heading">
              <h1>Welcome back.</h1>
              <p>Sign in to continue your journey.</p>
            </div>

            <div className="auth-fields">
              <div className="auth-group">
                <label htmlFor="email">Email address</label>
                <input
                  className="auth-input"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="auth-group">
                <label htmlFor="password">Password</label>
                <input
                  className="auth-input"
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            <button
              className="auth-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <span>→</span>}
            </button>

            <p className="auth-footer">
              Don't have an account?{" "}
              <Link to="/register">Create account</Link>
            </p>

            <div className="auth-security">
              <span></span>
              Secure AI-powered authentication
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Login;
