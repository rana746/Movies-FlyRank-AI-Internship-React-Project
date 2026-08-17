import useAuthViewModel from "./useAuthViewModel";
import "./AuthView.css";

function AuthView() {
  const {
    email,
    password,
    mode,
    loading,
    error,
    setEmail,
    setPassword,
    handleSubmit,
    toggleMode,
  } = useAuthViewModel();

  const title = mode === "login" ? "Login" : "Create Account";
  const submitLabel = mode === "login" ? "Login" : "Create Account";
  const switchLabel = mode === "login" ? "Create Account" : "Login";

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="auth-title">{title}</h1>

        {error && <div className="auth-error">{error}</div>}

        <form
          className="auth-form"
          onSubmit={(event) => {
            event.preventDefault();
            void handleSubmit();
          }}
        >
          <div className="form-group">
            <input
              type="email"
              className="auth-input"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email"
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              className="auth-input"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Password"
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              required
            />
          </div>

          <button
            type="submit"
            className="auth-submit-button"
            disabled={loading}
          >
            {loading ? "Loading..." : submitLabel}
          </button>
        </form>

        <div className="auth-footer">
          <p className="auth-toggle-text">
            {mode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}
          </p>
          <button
            type="button"
            className="auth-toggle-button"
            onClick={toggleMode}
          >
            {switchLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuthView;
