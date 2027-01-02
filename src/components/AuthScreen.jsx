import { useState } from "react";
import { useDispatch } from "react-redux";
import { demoTasks, demoUser } from "../utils/demo";
import { setItemsToLocalStorage } from "../utils/localStorage";
import { loginDemoUser } from "../features/userSlice";
import { setTasks, getAllTasks } from "../features/tasksSlice";
import { useNavigate } from "react-router";
import { registerUser, loginUser } from "../features/userSlice";

const AuthScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isSignup = mode === "signup";

  const submit = async (e) => {
    e.preventDefault();

    try {
      if (mode === "signup") {
        await dispatch(registerUser({ name, email, password })).unwrap();
      } else {
        await dispatch(loginUser({ email, password })).unwrap();
      }

      await dispatch(getAllTasks()).unwrap();
    } catch (error) {
      console.error(error);
    }
  };

  const onDemo = () => {
    dispatch(loginDemoUser(demoUser));
    setItemsToLocalStorage("user", demoUser);
    dispatch(setTasks(demoTasks));
    navigate("/");
  };
  return (
    <section className="auth-panel">
      <div className="auth-form-wrap">
        <div className="auth-mobile-brand">
          🌱 <strong>TodoMate</strong>
        </div>
        <span className="auth-kicker">WELCOME TO YOUR TASK GARDEN</span>
        <h2>{isSignup ? "Create your account" : "Welcome back"}</h2>
        <p className="auth-intro">
          {isSignup
            ? "Plant a new garden and keep your little wins together."
            : "Your next little win is waiting. Sign in to continue."}
        </p>
        <div className="auth-mode-tabs">
          <button
            type="button"
            className={!isSignup ? "selected" : ""}
            onClick={() => {
              setMode("login");
              setError("");
            }}
          >
            Sign in
          </button>
          <button
            type="button"
            className={isSignup ? "selected" : ""}
            onClick={() => {
              setMode("signup");
              setError("");
            }}
          >
            Create account
          </button>
        </div>
        <form className="auth-form" onSubmit={(e) => submit(e)}>
          {isSignup && (
            <label className="auth-field">
              Your name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="What should we call you?"
                maxLength={40}
                autoComplete="name"
                required
              />
            </label>
          )}
          <label className="auth-field">
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label className="auth-field">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={
                isSignup ? "At least 8 characters" : "Enter your password"
              }
              minLength={8}
              autoComplete={isSignup ? "new-password" : "current-password"}
              required
            />
          </label>
          {isSignup && (
            <label className="auth-field">
              Confirm password
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Type your password again"
                minLength={8}
                autoComplete="new-password"
                required
              />
            </label>
          )}
          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}
          <button
            className="button button-primary auth-submit"
            type="submit"
            disabled={busy}
          >
            {busy
              ? "Please wait…"
              : isSignup
                ? "Create my garden"
                : "Sign in to TodoMate"}{" "}
            <span>→</span>
          </button>
        </form>
        <div className="auth-divider">
          <span>or</span>
        </div>
        <button
          type="button"
          className="demo-login-button"
          onClick={() => onDemo()}
        >
          <span>🌿</span>
          <span>
            <strong>Explore with a demo account</strong>
            <small>No sign-up needed · Sample tasks included</small>
          </span>
          <span className="demo-arrow">↗</span>
        </button>
        <p className="auth-local-note">
          <span>🔒</span> Demo accounts stay in this browser. This is a frontend
          prototype, not production-grade authentication.
        </p>
      </div>
      <div className="auth-panel-bottom">
        Made for calmer days <span>✿</span>
      </div>
    </section>
  );
};

export default AuthScreen;
