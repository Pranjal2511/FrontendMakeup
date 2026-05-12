import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [userId, setUserId] = useState("admin");
  const [password, setPassword] = useState("1234");
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!userId || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (login(userId, password)) {
      if (rememberMe) {
        localStorage.setItem("loginUserId", userId);
        localStorage.setItem("loginPassword", password);
      } else {
        localStorage.removeItem("loginUserId");
        localStorage.removeItem("loginPassword");
      }
      navigate("/");
    } else {
      setError("Invalid credentials. Please use admin/1234");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>
            Event<span>Manager</span>
          </h1>
          <p>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>User ID</label>
            <input
              type="text"
              placeholder="admin"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="login-input"
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="1234"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input"
              autoComplete="current-password"
            />
          </div>

          <div
            className="form-group"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginTop: 8,
            }}
          >
            <input
              type="checkbox"
              id="rememberMe"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              style={{ cursor: "pointer" }}
            />
            <label
              htmlFor="rememberMe"
              style={{ cursor: "pointer", margin: 0, fontSize: "0.9rem" }}
            >
              Remember me
            </label>
          </div>

          {error && (
            <div className="login-error">
              <span>⚠ {error}</span>
            </div>
          )}

          <button type="submit" className="login-button">
            Sign In
          </button>

          <div className="login-divider">
            <span>or</span>
          </div>
        </form>

        <div className="login-footer">
          <p>© 2026 EventManager. All rights reserved.</p>
        </div>
      </div>

      <div className="login-bg"></div>
    </div>
  );
}
