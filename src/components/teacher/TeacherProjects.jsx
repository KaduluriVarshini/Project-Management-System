import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProjectContext } from "./ProjectDataContext";
import "./TeacherProjects.css";

export default function TeacherProjects() {
  const navigate = useNavigate();
  const { projects } = useContext(ProjectContext);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  // Sample student data for avatars
  const sampleStudents = [
    { initials: "AE", color: "#34d399" },
    { initials: "BE", color: "#60a5fa" },
    { initials: "CD", color: "#f97316" },
    { initials: "DJ", color: "#8b5cf6" },
  ];

  // Filter projects by status
  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "All") return true;
    return (project.status || "").toLowerCase() === activeFilter.toLowerCase();
  });

  // Get a few avatars for each project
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
        return "#34d399";
      case "pending":
        return "#f59e0b";
      case "completed":
        return "#6366f1";
      default:
        return "#64748b";
    }
  };

  return (
    <div className="projects-container">
      <div className="projects-header">
        <div>
          <h1>All Projects</h1>
          <p className="muted">{projects.length} projects total</p>
        </div>

        <button
          className="new-project-btn"
          onClick={() => navigate("/teacher/create")}
        >
          + New Project
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {["All", "In Progress", "Pending", "Completed"].map((filter) => (
          <button
            key={filter}
            className={`filter-tab ${activeFilter === filter ? "active" : ""}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="projects-grid">
        {filteredProjects.length === 0 ? (
          <p className="no-projects">No projects in this category yet.</p>
        ) : (
          filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-card-item"
              onClick={() => setSelectedProject(project)}
              style={{ cursor: "pointer" }}
            >
              {/* Header with title and status */}
              <div className="card-header">
                <div>
                  <h3>{project.name}</h3>
                  <p className="course-name">{project.course}</p>
                </div>
                {project.status && (
                  <span className="status-badge" style={{ backgroundColor: getStatusColor(project.status) }}>
                    {project.status}
                  </span>
                )}
              </div>

              {/* Student Avatars */}
              <div className="avatars-group">
                {getAvatars(project.id).map((student, idx) => (
                  <div
                    key={idx}
                    className="avatar"
                    style={{ backgroundColor: student.color }}
                  >
                    {student.initials}
                  </div>
                ))}
              </div>

              {/* Due Date */}
              <p className="due-date">{formatDate(project.dueDate)}</p>

              {/* Progress Bar */}
              <div className="progress-section">
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${project.progress || 0}%` }}
                  ></div>
                </div>
                <span className="progress-text">{project.progress || 0}%</span>
              </div>
            </div>
          ))
        )}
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