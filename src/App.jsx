// import "./App.css";

// function App() {
//   return (
//     <div>
//       <h1>Project Management Dashboard</h1>
//     </div>
//   );
// }

// export default App;

import { useEffect, useState } from "react";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import TaskDashboard from "./components/TaskDashboard";
import "./App.css";

function App() {
  const [projects, setProjects] = useState(() => {
    const savedProjects = localStorage.getItem("projects");
    return savedProjects ? JSON.parse(savedProjects) : [];
  });

  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [editingProject, setEditingProject] = useState(null);

  // Save projects whenever project data changes
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  // Add new project
  const addProject = (project) => {
    const newProject = {
      id: Date.now(),
      title: project.title,
      description: project.description,
      tasks: [],
    };

    setProjects([...projects, newProject]);
  };

  // Update project
  const updateProject = (updatedProject) => {
    setProjects(
      projects.map((project) =>
        project.id === updatedProject.id
          ? { ...project, ...updatedProject }
          : project
      )
    );

    setEditingProject(null);
  };

  // Delete project
  const deleteProject = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (confirmDelete) {
      setProjects(projects.filter((project) => project.id !== id));
    }
  };

  // Update tasks of selected project
  const updateTasks = (newTasks) => {
    setProjects(
      projects.map((project) =>
        project.id === selectedProjectId
          ? { ...project, tasks: newTasks }
          : project
      )
    );
  };

  const selectedProject = projects.find(
    (project) => project.id === selectedProjectId
  );

  return (
    <div className="app">
      <header className="header">
        <h1>Project Management Dashboard</h1>
        <p>Manage your projects and tasks efficiently</p>
      </header>

      <main className="container">
        {selectedProjectId === null ? (
          <>
            <ProjectForm
              addProject={addProject}
              updateProject={updateProject}
              editingProject={editingProject}
              setEditingProject={setEditingProject}
            />

            <ProjectList
              projects={projects}
              selectProject={setSelectedProjectId}
              deleteProject={deleteProject}
              editProject={setEditingProject}
            />
          </>
        ) : (
          <TaskDashboard
            project={selectedProject}
            updateTasks={updateTasks}
            goBack={() => setSelectedProjectId(null)}
          />
        )}
      </main>
    </div>
  );
}

export default App;