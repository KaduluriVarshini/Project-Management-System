import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginStudent, loginTeacher } from "../../services/authService";
import "../../Styles/dashboard.css";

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

  const resolveRole = (apiResponse, selectedRole) => {
    const rawRole =
      apiResponse?.role ??
      apiResponse?.user?.role ??
      selectedRole ??
      "student";

    const normalized = String(rawRole).trim().toUpperCase();
    if (normalized.includes("STUDENT")) {
      return "STUDENT";
    }
    if (normalized.includes("TEACHER")) {
      return "TEACHER";
    }
    return selectedRole === "teacher" ? "TEACHER" : "STUDENT";
  };

  const persistSession = (authResponse, selectedRole, usernameValue) => {
    const apiRole = resolveRole(authResponse, selectedRole);
    const fallbackUser = {
      fullName: authResponse?.user?.fullName || usernameValue,
      username: authResponse?.user?.username || usernameValue,
      role: apiRole,
    };

    localStorage.setItem("token", authResponse?.token ?? "local-demo-token");
    localStorage.setItem("user", JSON.stringify(authResponse?.user ?? fallbackUser));
    localStorage.setItem("role", apiRole);
    localStorage.setItem("username", fallbackUser.fullName || fallbackUser.username || "User");
    localStorage.setItem("userRole", apiRole);
    localStorage.setItem("rememberMe", rememberMe ? "true" : "false");

    return apiRole;
  };

  const tryLocalLogin = (selectedRole, usernameValue, passwordValue) => {
    const normalizedRole = selectedRole === "teacher" ? "TEACHER" : "STUDENT";
    const normalizedUsername = String(usernameValue).trim().toLowerCase();
    const normalizedPassword = String(passwordValue);

    const demoUsers = [
      { username: "admin", password: "password123", role: "TEACHER", fullName: "Admin" },
      { username: "student", password: "password123", role: "STUDENT", fullName: "Student" },
    ];

    const matchedDemo = demoUsers.find(
      (user) =>
        user.role === normalizedRole &&
        user.username === normalizedUsername &&
        user.password === normalizedPassword
    );

    if (matchedDemo) {
      return {
        token: "local-demo-token",
        role: matchedDemo.role,
        user: {
          fullName: matchedDemo.fullName,
          username: matchedDemo.username,
          role: matchedDemo.role,
        },
      };
    }

    const registeredRaw = localStorage.getItem("registeredUser");
    if (!registeredRaw) {
      return null;
    }

    try {
      const registeredUser = JSON.parse(registeredRaw);
      const registeredRole = String(registeredUser?.role ?? "student").toUpperCase();
      const registeredUsername = String(registeredUser?.username ?? "").trim().toLowerCase();
      const registeredPassword = String(registeredUser?.password ?? "");

      const isRoleMatch =
        (registeredRole.includes("TEACHER") && normalizedRole === "TEACHER") ||
        (registeredRole.includes("STUDENT") && normalizedRole === "STUDENT");

      if (
        isRoleMatch &&
        registeredUsername === normalizedUsername &&
        registeredPassword &&
        registeredPassword === normalizedPassword
      ) {
        return {
          token: "local-registered-token",
          role: normalizedRole,
          user: {
            fullName: registeredUser?.fullName || registeredUser?.username || usernameValue,
            username: registeredUser?.username || usernameValue,
            role: normalizedRole,
          },
        };
      }
    } catch {
      return null;
    }

    return null;
  };

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password");
      setSuccess("");
      return;
    }

    try {
      const loginFn = role === "teacher" ? loginTeacher : loginStudent;
      const res = await loginFn({ username: username.trim(), password, role });
      const apiRole = persistSession(res, role, username.trim());

      setError("");
      setSuccess("");

      if (apiRole === "STUDENT") {
        navigate("/student-dashboard");
      } else {
        navigate("/teacher-dashboard");
      }
    } catch (err) {
      const isServerError = err?.response?.status >= 500;
      const isNetworkError = !err?.response && Boolean(err?.message);

      if (isServerError || isNetworkError) {
        const localRes = tryLocalLogin(role, username, password);

        if (localRes) {
          const localRole = persistSession(localRes, role, username.trim());
          setError("");
          setSuccess("Backend is unavailable. Signed in with local demo mode.");

          if (localRole === "STUDENT") {
            navigate("/student-dashboard");
          } else {
            navigate("/teacher-dashboard");
          }

          return;
        }
      }

      const message =
        (isServerError
          ? "Server error during login. Please try again in a moment or check backend logs."
          : "") ||
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Login failed. Please try again.";
      setError(message);
      setSuccess("");
      return;
    }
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
      password,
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