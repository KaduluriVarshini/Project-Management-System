import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProjectContext } from "./ProjectDataContext";
import "./TeacherDashboard.css";

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const { projects } = useContext(ProjectContext);
  const [selectedProject, setSelectedProject] = useState(null);

  // Calculate stats
  const totalProjects = projects.length;
  const activeGroups = Math.max(8, Math.ceil(totalProjects * 0.7));
  const pendingReviews = projects.filter((p) => p.status === "pending").length;
  const submittedToday = Math.max(3, Math.floor(totalProjects * 0.3));

  // Get recent projects (last 3)
  const recentProjects = projects.slice(-3).reverse();

  // Sample student data for avatars
  const sampleStudents = [
    { initials: "AE", color: "#34d399" },
    { initials: "BE", color: "#60a5fa" },
    { initials: "CD", color: "#f97316" },
    { initials: "DJ", color: "#8b5cf6" },
  ];

  const getAvatars = (projectId) => {
    const seed = projectId % sampleStudents.length;
    return sampleStudents.slice(seed, seed + 3);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "No date";
    const date = new Date(dateStr);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `Due ${months[date.getMonth()]} ${date.getDate()}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "in progress":
        return "in-progress";
      case "pending":
        return "pending";
      case "completed":
        return "completed";
      default:
        return "unknown";
    }
  };

  return (
    <div className="teacher-dashboard">
      <div className="dashboard-header">
        <h1>Teacher Dashboard</h1>
        <p>Monitor and manage all group projects</p>
      </div>

      <div className="stats-grid">
        <StatCard icon="📁" value={totalProjects} label="Total Projects" />
        <StatCard icon="👥" value={activeGroups} label="Active Groups" />
        <StatCard icon="🕒" value={pendingReviews} label="Pending Reviews" />
        <StatCard icon="📊" value={submittedToday} label="Submitted Today" />
      </div>

      <div className="recent-projects-section">
        <div className="section-header">
          <h2>Recent Projects</h2>
          <button className="view-all-btn" onClick={() => navigate("/teacher/projects")}>
            View All →
          </button>
        </div>

        {recentProjects.length === 0 ? (
          <p className="no-data">No projects yet. Create one to get started!</p>
        ) : (
          <div className="recent-projects-list">
            {recentProjects.map((project) => (
              <div
                key={project.id}
                className="recent-project-card"
                onClick={() => setSelectedProject(project)}
                style={{ cursor: "pointer" }}
              >
                <div className="project-header-row">
                  <div>
                    <h3>{project.name}</h3>
                    <p className="course-name">{project.course}</p>
                    <div className="project-meta-row">
                      <div className="avatars-group">
                        {getAvatars(project.id).map((student, idx) => (
                          <div
                            key={idx}
                            className="avatar-small"
                            style={{ backgroundColor: student.color }}
                          >
                            {student.initials}
                          </div>
                        ))}
                      </div>
                      <p className="due-date-small">{formatDate(project.dueDate)}</p>
                    </div>
                  </div>
                  <span className={`status-badge ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>

                <div className="progress-row">
                  <div className="progress-bar-small">
                    <div
                      className="progress-fill-small"
                      style={{ width: `${project.progress || 0}%` }}
                    ></div>
                  </div>
                  <span className="progress-text-small">{project.progress || 0}%</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="quick-actions-section">
        <h2>Quick Actions</h2>
        <div className="quick-actions-grid">
          <QuickActionCard
            icon="+"
            title="Create Project"
            subtitle="Assign new group work"
            onClick={() => navigate("/teacher/create")}
          />
          <QuickActionCard
            icon="✓"
            title="Review Submissions"
            subtitle={`${pendingReviews} pending reviews`}
            onClick={() => navigate("/teacher/submissions")}
          />
          <QuickActionCard
            icon="💬"
            title="Send Announcement"
            subtitle="Message all groups"
            onClick={() => navigate("/teacher/submissions")}
          />
          <QuickActionCard
            icon="📈"
            title="View Analytics"
            subtitle="Progress reports"
            onClick={() => navigate("/teacher/analytics")}
          />
        </div>
      </div>

      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

function ProjectDetailModal({ project, onClose }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "in progress":
        return "#f59e0b";
      case "pending":
        return "#f59e0b";
      case "completed":
        return "#34d399";
      default:
        return "#64748b";
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content project-detail-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{project.name}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="project-detail-section">
            <h3>Project Information</h3>
            <div className="detail-row">
              <span className="detail-label">Course:</span>
              <span className="detail-value">{project.course}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Description:</span>
              <span className="detail-value">{project.description || "No description"}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Due Date:</span>
              <span className="detail-value">{project.dueDate || "Not set"}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Status:</span>
              <span
                className="status-badge-detail"
                style={{ backgroundColor: getStatusColor(project.status) }}
              >
                {project.status}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Progress:</span>
              <span className="detail-value">{project.progress || 0}%</span>
            </div>
          </div>

          <div className="team-members-detail-section">
            <h3>Team Members ({project.teamMembers?.length || 0})</h3>
            {project.teamMembers && project.teamMembers.length > 0 ? (
              <div className="team-members-detail-list">
                {project.teamMembers.map((member) => (
                  <div key={member.id} className="team-member-detail-card">
                    <div className="member-detail-avatar">{member.name.charAt(0)}</div>
                    <div className="member-detail-info">
                      <p className="member-detail-name">{member.name}</p>
                      <p className="member-detail-email">{member.email}</p>
                    </div>
                    {project.studentMarks && project.studentMarks[member.name] && (
                      <div className="member-marks-info">
                        <span className="member-marks">{project.studentMarks[member.name].marks}</span>
                        <span className="member-grade">
                          {project.studentMarks[member.name].grade}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-team-members">No team members assigned.</p>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-close" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, value, label }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <h3>{value}</h3>
        <p>{label}</p>
      </div>
    </div>
  );
}

function QuickActionCard({ icon, title, subtitle, onClick }) {
  return (
    <button type="button" className="quick-action-card" onClick={onClick}>
      <div className="action-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{subtitle}</p>
    </button>
  );
}