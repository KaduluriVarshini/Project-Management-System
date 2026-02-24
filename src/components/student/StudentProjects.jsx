import { useMemo, useState } from "react";
import "./StudentProjects.css";

const projectFilters = ["All", "In Progress", "Pending", "Completed"];

const projects = [
  {
    title: "Climate Change Research",
    subject: "Environmental Science 101",
    members: ["AC", "BS", "CD"],
    due: "Due Feb 15",
    progress: 65,
    status: "in progress",
  },
  {
    title: "Mobile App Prototype",
    subject: "Software Engineering",
    members: ["DL", "EW", "FB", "+1"],
    due: "Due Feb 28",
    progress: 40,
    status: "in progress",
  },
  {
    title: "Marketing Campaign",
    subject: "Business Studies",
    members: ["HM", "IB"],
    due: "Due Mar 10",
    progress: 15,
    status: "pending",
  },
];

export default function StudentProjects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projects;
    }
    return projects.filter(
      (project) => project.status.toLowerCase() === activeFilter.toLowerCase()
    );
  }, [activeFilter]);

  return (
    <div className="student-projects-page">
      <header className="student-projects-header">
        <h1>My Projects</h1>
        <p>{projects.length} projects total</p>
      </header>

      <div className="student-project-filters">
        {projectFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            className={activeFilter === filter ? "active" : ""}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <section className="student-project-cards">
        {filteredProjects.map((project) => (
          <article key={project.title} className="student-project-item">
            <div className="student-project-item-top">
              <div>
                <h3>{project.title}</h3>
                <p className="student-project-item-subject">{project.subject}</p>
                <div className="student-project-item-meta">
                  <div className="student-member-stack">
                    {project.members.map((member) => (
                      <span key={member}>{member}</span>
                    ))}
                  </div>
                  <p>{project.due}</p>
                </div>
              </div>
              <span className={`student-status-pill ${project.status.replace(" ", "-")}`}>
                {project.status}
              </span>
            </div>

            <div className="student-project-item-progress">
              <div className="student-progress-bar-track">
                <div style={{ width: `${project.progress}%` }} />
              </div>
              <span>{project.progress}%</span>
            </div>
          </article>
        ))}

        {filteredProjects.length === 0 && (
          <div className="student-project-empty">No projects found in this filter.</div>
        )}
      </section>
    </div>
  );
}