import { useContext, useState } from "react";
import { ProjectContext } from "../teacher/ProjectDataContext";
import "./StudentSubmissions.css";

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

export default function StudentSubmissions() {
  const { projects, submitProjectFile } = useContext(ProjectContext);
  const [selectedFiles, setSelectedFiles] = useState({});
  const [uploadingId, setUploadingId] = useState(null);

  const handleFileChange = (projectId, file) => {
    if (!file) {
      return;
    }
    setSelectedFiles((prev) => ({ ...prev, [projectId]: file }));
  };

  const handleSubmit = async (projectId) => {
    const file = selectedFiles[projectId];
    if (!file) {
      alert("Please choose a file first.");
      return;
    }

    setUploadingId(projectId);
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const username = localStorage.getItem("username") || "Student";

      submitProjectFile(projectId, {
        id: Date.now(),
        fileName: file.name,
        fileType: file.type || "application/octet-stream",
        fileSize: file.size,
        uploadedBy: username,
        uploadedAt: new Date().toISOString(),
        dataUrl,
      });

      setSelectedFiles((prev) => {
        const next = { ...prev };
        delete next[projectId];
        return next;
      });
      alert("File submitted successfully!");
    } catch {
      alert("Could not upload file. Please try again.");
    } finally {
      setUploadingId(null);
    }
  };

  return (
    <div className="student-submissions-page">
      <header className="student-submissions-header">
        <h1>My Submissions</h1>
        <p>Upload your project files for teacher review</p>
      </header>

      <section className="student-submissions-list">
        {projects.length === 0 ? (
          <p className="student-submissions-empty">No projects available for submission.</p>
        ) : (
          projects.map((project) => {
            const latestSubmission = project.submissions?.[project.submissions.length - 1];
            const selectedFile = selectedFiles[project.id];

            return (
              <article key={project.id} className="student-submission-card">
                <div className="student-submission-info">
                  <h3>{project.name}</h3>
                  <p>{project.course}</p>
                  {latestSubmission ? (
                    <small>
                      Last uploaded: {latestSubmission.fileName}
                    </small>
                  ) : (
                    <small>No file uploaded yet</small>
                  )}
                </div>

                <div className="student-submission-actions">
                  <input
                    type="file"
                    onChange={(event) => handleFileChange(project.id, event.target.files?.[0])}
                  />
                  {selectedFile && <span>{selectedFile.name}</span>}
                  <button
                    type="button"
                    onClick={() => handleSubmit(project.id)}
                    disabled={uploadingId === project.id}
                  >
                    {uploadingId === project.id ? "Uploading..." : "Submit"}
                  </button>
                </div>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}