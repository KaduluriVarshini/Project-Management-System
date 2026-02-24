import { useContext } from "react";
import { ProjectContext } from "./ProjectDataContext";
import "./Analytics.css";

const fallbackOverview = [
  { id: "a1", name: "Climate Change Research", progress: 65 },
  { id: "a2", name: "Mobile App Prototype", progress: 40 },
  { id: "a3", name: "Marketing Campaign", progress: 15 },
];

export default function Analytics() {
  const { projects } = useContext(ProjectContext);

  const overviewProjects =
    projects.length > 0
      ? projects.slice(0, 3).map((project) => ({
          id: project.id,
          name: project.name,
          progress: Number(project.progress) || 0,
        }))
      : fallbackOverview;

  const tasksCompleted = 24;
  const messagesSent = 18;
  const filesUploaded = 6;
  const milestonesHit = 3;

  return (
    <div className="analytics-container">
      {/* Header */}
      <div className="analytics-header">
        <h1>Analytics</h1>
        <p>Track progress across all projects</p>
      </div>

      <div className="analytics-grid">
        <section className="analytics-card progress-section">
          <h2>Progress Overview</h2>
          <div className="progress-list">
            {overviewProjects.length === 0 ? (
              <p className="no-data">No projects to display</p>
            ) : (
              overviewProjects.map((project) => (
                <div key={project.id} className="analytics-progress-item">
                  <div className="analytics-progress-label">
                    <span className="analytics-project-name">{project.name}</span>
                    <span className="analytics-progress-percent">{project.progress}%</span>
                  </div>
                  <div className="analytics-progress-bar" role="progressbar" aria-valuenow={project.progress} aria-valuemin={0} aria-valuemax={100}>
                    <div
                      className="analytics-progress-fill"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="analytics-card activity-section">
          <h2>This Week’s Activity</h2>
          <div className="activity-metrics">
            <Metric value={tasksCompleted} label="Tasks Completed" color="green" />
            <Metric value={messagesSent} label="Messages Sent" color="indigo" />
            <Metric value={filesUploaded} label="Files Uploaded" color="amber" />
            <Metric value={milestonesHit} label="Milestones Hit" color="rose" />
          </div>
        </section>
      </div>
    </div>
  );
}

function Metric({ value, label, color }) {
  return (
    <div className="metric-item">
      <div className={`metric-value ${color}`}>{value}</div>
      <p className="metric-label">{label}</p>
    </div>
  );
}