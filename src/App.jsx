import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/auth/Login";

import TeacherLayout from "./components/teacher/TeacherLayout";
import StudentLayout from "./components/student/StudentLayout";

import TeacherDashboard from "./components/teacher/TeacherDashboard";
import TeacherProjects from "./components/teacher/TeacherProjects";
import CreateProject from "./components/teacher/CreateProject";
import Submissions from "./components/teacher/Submissions";
import Analytics from "./components/teacher/Analytics";
import { ProjectProvider } from "./components/teacher/ProjectContext";

import StudentDashboard from "./components/student/StudentDashboard";
import StudentProjects from "./components/student/StudentProjects";
import StudentTasks from "./components/student/StudentTasks";
import StudentSubmissions from "./components/student/StudentSubmissions";
import StudentCalendar from "./components/student/StudentCalendar";

export default function App() {
  return (
    <ProjectProvider>
      <BrowserRouter>
        <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/teacher" element={<TeacherLayout />}>
          <Route index element={<TeacherDashboard />} />
          <Route path="projects" element={<TeacherProjects />} />
          <Route path="create" element={<CreateProject />} />
          <Route path="submissions" element={<Submissions />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>

        <Route path="/teacher-dashboard" element={<Navigate to="/teacher" replace />} />

        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="projects" element={<StudentProjects />} />
          <Route path="tasks" element={<StudentTasks />} />
          <Route path="calendar" element={<StudentCalendar />} />
          <Route path="submissions" element={<StudentSubmissions />} />
        </Route>

        <Route path="/student-dashboard" element={<Navigate to="/student" replace />} />

        <Route path="*" element={<Navigate to="/" />} />

        </Routes>
      </BrowserRouter>
    </ProjectProvider>
  );
}