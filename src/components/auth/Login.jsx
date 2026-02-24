import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/dashboard.css";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("student");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const authPhotos = [
    "https://picsum.photos/seed/pms-team/420/260",
    "https://picsum.photos/seed/pms-work/420/260",
    "https://picsum.photos/seed/pms-collab/420/260",
  ];

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password");
      setSuccess("");
      return;
    }

    localStorage.setItem("username", username.trim());
    localStorage.setItem("userRole", role);
    localStorage.setItem("rememberMe", rememberMe ? "true" : "false");
    localStorage.setItem("displayName", fullName.trim() || username.trim());
    setError("");
    setSuccess("");

    if (role === "teacher") {
      navigate("/teacher");
      return;
    }
    navigate("/student");
  };

  const handleRegister = () => {
    if (!fullName.trim() || !username.trim() || !password.trim()) {
      setError("Please fill all required fields");
      setSuccess("");
      return;
    }
    if (password !== confirmPassword) {
      setError("Password and confirm password do not match");
      setSuccess("");
      return;
    }

    const newUser = {
      fullName: fullName.trim(),
      username: username.trim(),
      role,
    };
    localStorage.setItem("registeredUser", JSON.stringify(newUser));
    setError("");
    setSuccess("Registered successfully. Please login now.");
    setMode("login");
    setConfirmPassword("");
  };

  return (
    <div className="login-page">
      <div className="auth-shell">
        <aside className="auth-cover">
          <div className="auth-cover-content">
            <div className="login-brand">
              <div className="brand-icon">✓</div>
              <h1>Project Management System</h1>
            </div>
            <p className="auth-cover-text">
              Plan, collaborate, and track team progress with a clean workspace.
            </p>

            <div className="auth-photo-grid">
              {authPhotos.map((photo, index) => (
                <div
                  key={photo}
                  className={`auth-photo-card photo-${index + 1}`}
                  style={{ backgroundImage: `url(${photo})` }}
                />
              ))}
            </div>
          </div>
        </aside>

        <div className="login-card">
          <div className="auth-tabs">
            <button
              type="button"
              className={mode === "login" ? "tab-btn active" : "tab-btn"}
              onClick={() => {
                setMode("login");
                setError("");
              }}
            >
              Login
            </button>
            <button
              type="button"
              className={mode === "register" ? "tab-btn active" : "tab-btn"}
              onClick={() => {
                setMode("register");
                setError("");
              }}
            >
              Register
            </button>
          </div>

          <p className="login-welcome">
            {mode === "login" ? "Welcome back!" : "Create your account"}
          </p>

          {mode === "register" && (
            <div className="login-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          )}

          <div className="login-field">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {mode === "register" && (
            <div className="login-field">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          )}

          <div className="login-field">
            <label>{mode === "login" ? "Login as" : "Register as"}</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>

          {mode === "login" && (
            <div className="login-row">
              <label className="remember-row">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <button type="button" className="forgot-btn">
                Forgot Password?
              </button>
            </div>
          )}

          {error && <p className="login-error">{error}</p>}
          {success && <p className="login-success">{success}</p>}

          <button
            type="button"
            className="signin-btn"
            onClick={mode === "login" ? handleLogin : handleRegister}
          >
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>

          <div className="login-demo-box">
            <p>Demo Credentials:</p>
            <small>Teacher: admin / password123</small>
            <small>Student: student / password123</small>
          </div>
        </div>
      </div>
    </div>
  );
}