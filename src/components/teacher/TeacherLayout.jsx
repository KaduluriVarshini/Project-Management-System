import Sidebar from "../Sidebar";
import { Outlet } from "react-router-dom";
import "../../Styles/dashboard.css";

export default function TeacherLayout() {
  return (
    <div className="layout">
      <Sidebar role="teacher" />
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}