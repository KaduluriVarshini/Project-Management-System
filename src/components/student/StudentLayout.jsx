import Sidebar from "../Sidebar";
import { Outlet } from "react-router-dom";
import "../../styles/dashboard.css";

export default function StudentLayout() {
  return (
    <div className="layout">
      <Sidebar role="student" />
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}