import "./StudentTasks.css";

const tasks = {
  todo: [
    {
      title: "Analysis Section",
      project: "Climate Change Research",
      owner: "Carol Davis",
      priority: "medium",
    },
    {
      title: "Create Visualizations",
      project: "Climate Change Research",
      owner: "Alice Chen",
      priority: "low",
    },
    {
      title: "Database Schema",
      project: "Mobile App Prototype",
      owner: "Grace Kim",
      priority: "medium",
    },
    {
      title: "Target Audience Research",
      project: "Marketing Campaign",
      owner: "Ian Black",
      priority: "high",
    },
  ],
  inProgress: [
    {
      title: "Data Collection",
      project: "Climate Change Research",
      owner: "Bob Smith",
      priority: "high",
    },
    {
      title: "High-fidelity Mockups",
      project: "Mobile App Prototype",
      owner: "Emma Wilson",
      priority: "high",
    },
    {
      title: "Backend API Design",
      project: "Mobile App Prototype",
      owner: "Frank Brown",
      priority: "medium",
    },
    {
      title: "Competitor Analysis",
      project: "Marketing Campaign",
      owner: "Hannah White",
      priority: "high",
    },
  ],
  completed: [
    {
      title: "Literature Review",
      project: "Climate Change Research",
      owner: "Alice Chen",
    },
    {
      title: "User Research",
      project: "Mobile App Prototype",
      owner: "David Lee",
    },
    {
      title: "Wireframes",
      project: "Mobile App Prototype",
      owner: "Emma Wilson",
    },
  ],
};

function TaskCard({ task, completed = false }) {
  return (
    <article className={`student-task-card ${completed ? "completed" : ""}`}>
      <h3>{task.title}</h3>
      <p>{task.project}</p>
      <div className="student-task-card-footer">
        <span>{task.owner}</span>
        {completed ? (
          <span className="student-task-check" title="Completed">
            ✓
          </span>
        ) : (
          <span className={`student-priority ${task.priority}`}>{task.priority}</span>
        )}
      </div>
    </article>
  );
}

export default function StudentTasks() {
  return (
    <div className="student-tasks-page">
      <header className="student-tasks-header">
        <h1>My Tasks</h1>
        <p>Manage your assigned tasks across all projects</p>
      </header>

      <section className="student-task-board">
        <div className="student-task-column">
          <h2 className="todo">To Do</h2>
          <div className="student-task-column-list">
            {tasks.todo.map((task) => (
              <TaskCard key={task.title} task={task} />
            ))}
          </div>
        </div>

        <div className="student-task-column">
          <h2 className="progress">In Progress</h2>
          <div className="student-task-column-list">
            {tasks.inProgress.map((task) => (
              <TaskCard key={task.title} task={task} />
            ))}
          </div>
        </div>

        <div className="student-task-column">
          <h2 className="done">Completed</h2>
          <div className="student-task-column-list">
            {tasks.completed.map((task) => (
              <TaskCard key={task.title} task={task} completed />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}