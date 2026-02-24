import { NavLink, useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

export default function Sidebar({ role }) {
  const navigate = useNavigate();
  const username = localStorage.getItem("username") || "User";
  const userRole = role === "teacher" ? "Teacher" : "Student";

  const handleLogout = () => {
    // Clear any stored user data
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    // Navigate to login
    navigate("/");
  };

  // Create initials from username
  const initials = username
    .split(" ")
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  return (
    <div className="sidebar">
      <h2 className="logo">projectManagementSystem</h2>

      {role === "teacher" ? (
        <>
          <NavLink to="/teacher">Dashboard</NavLink>
          <NavLink to="/teacher/projects">All Projects</NavLink>
          <NavLink to="/teacher/create">Create Project</NavLink>
          <NavLink to="/teacher/submissions">Submissions</NavLink>
          <NavLink to="/teacher/analytics">Analytics</NavLink>
        </>
      ) : (
        <>
          <NavLink to="/student">Dashboard</NavLink>
          <NavLink to="/student/projects">My Projects</NavLink>
          <NavLink to="/student/tasks">My Tasks</NavLink>
          <NavLink to="/student/calendar">Calendar</NavLink>
          <NavLink to="/student/submissions">My Submissions</NavLink>
        </>
      )}

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="user-avatar">{initials}</div>
          <div className="user-info">
            <p className="user-name">{username}</p>
            <p className="user-role">{userRole}</p>
          </div>
          <button className="logout-btn" onClick={handleLogout} title="Logout">
            →
          </button>
        </div>
      </div>
    </div>
  );
}