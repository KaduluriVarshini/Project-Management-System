import { useNavigate } from "react-router-dom";
import "../Styles/dashboard.css";

export default function TopBar({ username = "User" }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any stored user data
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    // Navigate to login
    navigate("/");
  };

  return (
    <div className="topbar">
      <div className="topbar-right">
        <span className="username">{username}</span>
        <button className="logout-btn-top" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
