import { useContext, useMemo } from "react";
import { ProjectContext } from "../teacher/ProjectContext";
import "./StudentDashboard.css";

export default function StudentDashboard() {
  const { projects } = useContext(ProjectContext);
  
  // Get current student from localStorage
  const currentStudent = useMemo(() => {
    return localStorage.getItem("username") || "Student";
  }, []);

  // Display all projects to students
  const studentProjects = useMemo(() => {
    return projects;
  }, [projects]);

  // Calculate stats
  const stats = useMemo(() => {
    const completedTasks = studentProjects.reduce(
      (sum, p) => sum + (p.submissions?.length || 0),
      0
    );
    const projectsWithMarks = studentProjects.filter(
      (p) => p.studentMarks && Object.keys(p.studentMarks).length > 0
    );
    
    // Calculate average from all available student marks
    let totalMarks = 0;
    let markCount = 0;
    projectsWithMarks.forEach((project) => {
      Object.values(project.studentMarks || {}).forEach((markData) => {
        if (markData.marks) {
          totalMarks += markData.marks;
          markCount++;
        }
      });
    });
    
    const avgMarks = markCount > 0 ? Math.round(totalMarks / markCount) : 0;

    return [
      { label: "Active Projects", value: studentProjects.length, icon: "📁" },
      { label: "Tasks Completed", value: completedTasks, icon: "🟣" },
      { label: "Upcoming Deadlines", value: 3, icon: "🗓️" },
      { label: "Average Marks", value: avgMarks, icon: "⭐" },
    ];
  }, [studentProjects, currentStudent]);
  return (
    <div className="student-dashboard">
      <header className="student-dashboard-header">
        <h1>My Dashboard</h1>
        <p>Track your projects and collaborate with your team</p>
      </header>

      <section className="student-stats-grid">
        {stats.map((card) => (
          <article key={card.label} className="student-stat-card">
            <span className="student-stat-icon">{card.icon}</span>
            <h3>{card.value}</h3>
            <p>{card.label}</p>
          </article>
        ))}
      </section>

      <section className="student-section-header">
        <h2>My Projects</h2>
      </section>

      <section className="student-projects-list">
        {studentProjects.length > 0 ? (
          studentProjects.map((project) => (
            <article key={project.id} className="student-project-card">
              <div className="student-project-top">
                <div>
                  <h3>{project.name}</h3>
                  <p className="student-project-subject">{project.course}</p>
                  <div className="student-project-meta">
                    <div className="student-team-avatars">
                      {project.teamMembers?.slice(0, 3).map((member) => (
                        <span key={member.id} title={member.name}>
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      ))}
                      {project.teamMembers?.length > 3 && (
                        <span>+{project.teamMembers.length - 3}</span>
                      )}
                    </div>
                    <p>{project.dueDate}</p>
                  </div>
                </div>
                <span className="student-project-status">{project.status}</span>
              </div>
              <div className="student-progress-row">
                <div className="student-progress-track">
                  <div style={{ width: `${project.progress}%` }} />
                </div>
                <span>{project.progress}%</span>
              </div>

              {project.studentMarks && Object.keys(project.studentMarks).length > 0 && (
                <div className="student-marks-display">
                  <div className="marks-info">
                    <span className="marks-label">Team Marks:</span>
                    <div className="team-marks-list">
                      {Object.entries(project.studentMarks).map(([studentName, markData]) => (
                        <span key={studentName} className="marks-badge">
                          {markData.marks} ({markData.grade})
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))
        ) : (
          <p className="no-projects-message">No projects assigned yet.</p>
        )}
      </section>
    </div>
  );
}