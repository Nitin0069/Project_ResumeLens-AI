
import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import "../auth.form.scss";

function Register() {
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
        password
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
    <main className="auth-page auth-register-page">
      <section className="auth-illustration">
        <div className="auth-paper">
          <div className="auth-beam"></div>

          <div className="auth-paper-header">
            <span>RESUME ANALYSIS</span>
            <span className="auth-paper-dot"></span>
          </div>

          <div className="auth-title"></div>

          <div className="auth-line"></div>
          <div className="auth-line"></div>
          <div className="auth-line short"></div>

          <div className="auth-paper-divider"></div>

          <div className="auth-paper-section"></div>
          <div className="auth-line"></div>
          <div className="auth-line short"></div>

          <div className="auth-chips">
            <span className="auth-chip">Resume</span>
            <span className="auth-chip">Interview</span>
            <span className="auth-chip">Job Description</span>
          </div>
        </div>

        <div className="auth-illustration-text">
          <h2>Your next opportunity starts here.</h2>
          <p>
            Build confidence, discover your strengths and
            prepare smarter with AI.
          </p>
        </div>
      </section>

      <section className="auth-register">
        <div className="auth-ring">
          <form className="auth-card" onSubmit={handleSubmit}>
            <h2 className="auth-brand">
              Resume Lens <span>AI</span>
            </h2>

            <div className="auth-heading">
              <h1>Create your account.</h1>
              <p>Start preparing for your next opportunity.</p>
            </div>

            <div className="auth-fields">
              <div className="auth-group">
                <label htmlFor="username">Username</label>
                <input
                  className="auth-input"
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Enter your username"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="auth-group">
                <label htmlFor="register-email">Email address</label>
                <input
                  className="auth-input"
                  id="register-email"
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
                <label htmlFor="register-password">Password</label>
                <input
                  className="auth-input"
                  id="register-password"
                  name="password"
                  type="password"
                  placeholder="Create a password"
                  autoComplete="new-password"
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
              {loading ? "Creating account..." : "Create Account"}
              {!loading && <span>→</span>}
            </button>

            <p className="auth-footer">
              Already have an account?{" "}
              <Link to="/login">Sign in</Link>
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

export default Register;
