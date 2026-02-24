import { createContext, useEffect, useState } from "react";

export const ProjectContext = createContext();

const STORAGE_KEY = "teacherProjects";

const defaultProjects = [
  {
    id: 1,
    name: "Climate Change Research",
    course: "Environmental Science 101",
    description: "Research and present climate change findings.",
    dueDate: "2024-02-15",
    groupSize: 3,
    status: "in progress",
    progress: 85,
    submissions: [],
    teamMembers: [
      { id: "s1", name: "Alice Chen", email: "alice@student.com" },
      { id: "s2", name: "Bob Smith", email: "bob@student.com" },
      { id: "s3", name: "Carol Davis", email: "carol@student.com" },
    ],
    studentMarks: {},
    remarks: "",
  },
  {
    id: 2,
    name: "Mobile App Prototype",
    course: "Software Engineering",
    description: "Build a working prototype for mobile users.",
    dueDate: "2024-02-28",
    groupSize: 4,
    status: "in progress",
    progress: 40,
    submissions: [],
    teamMembers: [
      { id: "s4", name: "David Lee", email: "david@student.com" },
      { id: "s5", name: "Emma Wong", email: "emma@student.com" },
      { id: "s6", name: "Frank Brown", email: "frank@student.com" },
      { id: "s7", name: "Grace Park", email: "grace@student.com" },
    ],
    studentMarks: {},
    remarks: "",
  },
  {
    id: 3,
    name: "Marketing Campaign",
    course: "Business Studies",
    description: "Design and pitch a campaign strategy.",
    dueDate: "2024-03-10",
    groupSize: 2,
    status: "pending",
    progress: 15,
    submissions: [],
    teamMembers: [
      { id: "s8", name: "Henry Miller", email: "henry@student.com" },
      { id: "s9", name: "Iris Chen", email: "iris@student.com" },
    ],
    studentMarks: {},
    remarks: "",
  },
];

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaultProjects;
      }
    }
    return defaultProjects;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const addProject = (projectData) => {
    const newProject = {
      id: Date.now(),
      status: "pending",
      progress: 0,
      submissions: [],
      teamMembers: projectData.teamMembers || [],
      studentMarks: {},
      remarks: "",
      ...projectData,
    };
    setProjects((prev) => [...prev, newProject]);
    return newProject;
  };

  const updateProjectReview = (projectId, reviewData) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id === projectId
          ? { ...project, ...reviewData }
          : project
      )
    );
  };

  const submitProjectFile = (projectId, submissionData) => {
    setProjects((prev) =>
      prev.map((project) => {
        if (project.id !== projectId) {
          return project;
        }
        return {
          ...project,
          status: "in progress",
          submissions: [...(project.submissions || []), submissionData],
        };
      })
    );
  };

  return (
    <ProjectContext.Provider
      value={{ projects, addProject, updateProjectReview, submitProjectFile }}
    >
      {children}
    </ProjectContext.Provider>
  );
}
