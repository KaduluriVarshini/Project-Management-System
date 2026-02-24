import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ProjectContext } from "./ProjectDataContext";
import "./createproject.css";

// Sample team members data
const AVAILABLE_MEMBERS = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com" },
  { id: 2, name: "Bob Smith", email: "bob@example.com" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com" },
  { id: 4, name: "Diana Prince", email: "diana@example.com" },
  { id: 5, name: "Evan Davis", email: "evan@example.com" },
  { id: 6, name: "Fiona Green", email: "fiona@example.com" },
];

// Calendar Date Picker Component
function CalendarPicker({ selectedDate, onDateSelect }) {
  const [currentMonth, setCurrentMonth] = useState(
    selectedDate ? new Date(selectedDate) : new Date()
  );

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleDateClick = (day) => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const formattedDate = newDate.toISOString().split("T")[0];
    onDateSelect(formattedDate);
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const monthName = currentMonth.toLocaleString("default", { month: "long", year: "numeric" });

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  return (
    <div className="calendar-picker">
      <div className="calendar-header">
        <button className="nav-btn" onClick={handlePrevMonth}>←</button>
        <h3>{monthName}</h3>
        <button className="nav-btn" onClick={handleNextMonth}>→</button>
      </div>
      <div className="weekdays">
        <div>Sun</div>
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
      </div>
      <div className="calendar-days">
        {days.map((day, idx) => (
          <button
            key={idx}
            className={`day ${day ? "active" : "empty"} ${
              selectedDate === `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                ? "selected"
                : ""
            }`}
            onClick={() => day && handleDateClick(day)}
            disabled={!day}
          >
            {day}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function CreateProject() {
  const navigate = useNavigate();
  const { addProject } = useContext(ProjectContext);
  const [formData, setFormData] = useState({
    name: "",
    course: "Software Engineering",
    description: "",
    dueDate: "",
    groupSize: "",
    teamMembers: [],
  });
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTeamSelector, setShowTeamSelector] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDateSelect = (date) => {
    setFormData({ ...formData, dueDate: date });
    setShowCalendar(false);
  };

  const handleAddMember = (member) => {
    if (!formData.teamMembers.find((m) => m.id === member.id)) {
      setFormData({
        ...formData,
        teamMembers: [...formData.teamMembers, member],
      });
    }
  };

  const handleRemoveMember = (memberId) => {
    setFormData({
      ...formData,
      teamMembers: formData.teamMembers.filter((m) => m.id !== memberId),
    });
  };



  const handleCreateProject = () => {
    if (!formData.name.trim()) {
      alert("Please enter a project name");
      return;
    }
    addProject(formData);
    navigate("/teacher/projects");
  };

  const handleCancel = () => {
    navigate("/teacher/projects");
  };

  return (
    <div className="create-page">
      <div className="create-card">

        <h1>Create New Project</h1>
        <p className="subtitle">
          Assign a new group project to your students
        </p>

        <div className="form-group">
          <label>Project Name</label>
          <input 
            type="text" 
            name="name"
            placeholder="Enter project name"
            value={formData.name}
            onChange={handleInputChange}
          />
        </div>

        <div className="form-group">
          <label>Course</label>
          <select 
            name="course"
            value={formData.course}
            onChange={handleInputChange}
          >
            <option>Software Engineering</option>
            <option>Web Development</option>
            <option>Database Systems</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea 
            name="description"
            placeholder="Describe the project requirements..."
            value={formData.description}
            onChange={handleInputChange}
          />
        </div>

        <div className="row">
          <div className="form-group">
            <label>Due Date</label>
            <div className="date-picker-wrapper">
              <button
                type="button"
                className="date-input-btn"
                onClick={() => setShowCalendar(!showCalendar)}
              >
                {formData.dueDate ? (
                  new Date(formData.dueDate).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })
                ) : (
                  "Select due date"
                )}
              </button>
              {showCalendar && (
                <div className="calendar-overlay">
                  <CalendarPicker
                    selectedDate={formData.dueDate}
                    onDateSelect={handleDateSelect}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Group Size</label>
            <input 
              type="number" 
              name="groupSize"
              placeholder="4"
              value={formData.groupSize}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Assign Team Members</label>
          <button
            type="button"
            className="toggle-team-btn"
            onClick={() => setShowTeamSelector(!showTeamSelector)}
          >
            {showTeamSelector ? "Hide Members" : "Add Members"} ({formData.teamMembers.length})
          </button>

          {showTeamSelector && (
            <div className="team-selector">
              <div className="available-members">
                <h4>Available Members</h4>
                <div className="members-grid">
                  {AVAILABLE_MEMBERS.map((member) => (
                    <div
                      key={member.id}
                      className="member-card"
                      onClick={() => handleAddMember(member)}
                    >
                      <div className="member-avatar">{member.name.charAt(0)}</div>
                      <div className="member-info">
                        <p className="member-name">{member.name}</p>
                        <p className="member-email">{member.email}</p>
                      </div>
                      <button className="add-member-btn">+</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {formData.teamMembers.length > 0 && (
            <div className="selected-members">
              <h4>Selected Team Members ({formData.teamMembers.length})</h4>
              <div className="members-list">
                {formData.teamMembers.map((member) => (
                  <div key={member.id} className="member-badge">
                    <div className="badge-content">
                      <span className="badge-avatar">{member.name.charAt(0)}</span>
                      <div className="badge-info">
                        <p>{member.name}</p>
                        <p>{member.email}</p>
                      </div>
                    </div>
                    <button
                      className="remove-member-btn"
                      onClick={() => handleRemoveMember(member.id)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="btn-row">
          <button className="create-btn" onClick={handleCreateProject}>
            Create Project
          </button>
          <button className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}