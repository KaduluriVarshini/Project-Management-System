import { useContext, useState } from "react";
import { ProjectContext } from "./ProjectDataContext";
import "./Submissions.css";

export default function Submissions() {
  const { projects } = useContext(ProjectContext);
  const [selectedProject, setSelectedProject] = useState(null);

  // Sample member counts for demo
  const memberCounts = {
    1: 3,
    2: 4,
    3: 2,
  };

  return (
    <div className="submissions-container">
      <div className="submissions-header">
        <h1>Submissions</h1>
        <p>Review and grade student submissions</p>
      </div>

      <div className="submissions-list">
        {projects.length === 0 ? (
          <p className="no-submissions">No submissions yet.</p>
        ) : (
          projects.map((project) => (
            <SubmissionItem
              key={project.id}
              project={project}
              memberCount={memberCounts[project.id] || 0}
              onReview={() => setSelectedProject(project)}
            />
          ))
        )}
      </div>

      {selectedProject && (
        <ReviewModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}

function SubmissionItem({ project, memberCount, onReview }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "in progress":
        return "#f59e0b";
      case "pending":
        return "#f59e0b";
      case "completed":
        return "#6366f1";
      default:
        return "#64748b";
    }
  };

  return (
    <div className="submission-item">
      <div className="submission-info">
        <h3>{project.name}</h3>
        <p className="course-info">
          {project.course} • {memberCount} members
        </p>
        <p className="course-info">
          Files submitted: {project.submissions?.length || 0}
        </p>
      </div>

      <div className="submission-actions">
        <span
          className="status-badge"
          style={{ backgroundColor: getStatusColor(project.status) }}
        >
          {project.status || "pending"}
        </span>
        <button className="review-btn" onClick={onReview}>
          Review
        </button>
      </div>
    </div>
  );
}

function ReviewModal({ project, onClose }) {
  const { updateProjectReview } = useContext(ProjectContext);
  const [studentMarks, setStudentMarks] = useState(project.studentMarks || {});
  const [remarks, setRemarks] = useState(project.remarks || "");

  const handleSave = () => {
    updateProjectReview(project.id, { studentMarks, remarks });
    onClose();
  };

  const calculateGrade = (marksValue) => {
    const marks = parseInt(marksValue) || 0;
    if (marks >= 90) return "A";
    if (marks >= 80) return "B";
    if (marks >= 70) return "C";
    if (marks >= 60) return "D";
    return "F";
  };

  const handleStudentMarkChange = (studentName, value) => {
    setStudentMarks((prev) => ({
      ...prev,
      [studentName]: {
        marks: parseInt(value) || 0,
        grade: calculateGrade(value),
      },
    }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Review Project: {project.name}</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="info-section">
            <h3>Project Details</h3>
            <div className="detail-row">
              <span className="label">Course:</span>
              <span className="value">{project.course}</span>
            </div>
            <div className="detail-row">
              <span className="label">Status:</span>
              <span className="value" style={{ textTransform: "capitalize" }}>
                {project.status}
              </span>
            </div>
            <div className="detail-row">
              <span className="label">Due Date:</span>
              <span className="value">{project.dueDate || "N/A"}</span>
            </div>

            <div className="uploaded-files-section">
              <h3>Uploaded Files</h3>
              {project.submissions?.length ? (
                <div className="uploaded-files-list">
                  {project.submissions.map((submission) => (
                    <div key={submission.id} className="uploaded-file-item">
                      <div>
                        <p>{submission.fileName}</p>
                        <small>
                          {submission.uploadedBy} • {new Date(submission.uploadedAt).toLocaleString()}
                        </small>
                      </div>
                      <a
                        href={submission.dataUrl}
                        download={submission.fileName}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View File
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-uploaded-file">No file uploaded by students yet.</p>
              )}
            </div>

            <div className="team-members-section">
              <h3>Team Members Marks</h3>
              <div className="team-members-list">
                {project.teamMembers && project.teamMembers.length > 0 ? (
                  project.teamMembers.map((member) => (
                    <div key={member.id} className="team-member-card">
                      <div className="member-info">
                        <h4>{member.name}</h4>
                        <p>{member.email}</p>
                      </div>
                      <div className="member-marking">
                        <div className="marks-input-group">
                          <label>Marks</label>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={studentMarks[member.name]?.marks || ""}
                            onChange={(e) => handleStudentMarkChange(member.name, e.target.value)}
                            placeholder="0"
                            className="member-marks-input"
                          />
                        </div>
                        <div className="grade-badge">
                          {studentMarks[member.name]?.grade || "-"}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="no-team-info">No team members information available.</p>
                )}
              </div>
            </div>
          </div>

          <div className="review-section">
            <h3>Overall Remarks</h3>

            <div className="form-group">
              <label>Remarks</label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Enter feedback and remarks for the entire team"
                className="remarks-input"
              />
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn-save" onClick={handleSave}>
            Save Review
          </button>
        </div>
      </div>
    </div>
  );
}