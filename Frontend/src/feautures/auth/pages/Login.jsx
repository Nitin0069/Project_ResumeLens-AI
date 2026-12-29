
import "../auth.form.scss"



function Login() {
  return (
    <div className="auth-page">

      <div className="auth-side auth-illustration">
        <div className="auth-paper">
          <div className="auth-beam"></div>

          <div className="auth-title"></div>

          <div className="auth-line"></div>
          <div className="auth-line"></div>
          <div className="auth-line"></div>
          <div className="auth-line"></div>

          <div className="auth-chips">
            <span className="auth-chip">Resume</span>
            <span className="auth-chip">Interview</span>
                        <span className="auth-chip">Job Description</span>

          </div>
        </div>
      </div>

      <div className="auth-side auth-login">
        <div className="auth-ring">

          <form className="auth-card">

            <h2 className="auth-brand">
              Resume Lens AI
            </h2>

            <h1>
              Login to your account
            </h1>

            <input
              className="auth-input"
              type="email"
              placeholder="Email address"
              autoComplete="email"
              required
            />

            <input
              className="auth-input"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              required
            />

            <div className="auth-error"></div>

            <button
              className="auth-btn"
              type="submit"
            >
              Sign In
            </button>

            <p>
              Don't have an account?{" "}
              <a href="/register">Register</a>
            </p>

          </form>

        </div>
      </div>

    </div>
  );
}

export default Login;
