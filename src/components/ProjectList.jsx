function ProjectList({
  projects,
  selectProject,
  deleteProject,
  editProject,
}) {
  return (
    <div className="projects-section">
      <h2>My Projects</h2>

      {projects.length === 0 ? (
        <div className="empty-message">
          <h3>No projects yet</h3>
          <p>Create your first project using the form above.</p>
        </div>
      ) : (
        <div className="project-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <h3>{project.title}</h3>

              <p>{project.description || "No description"}</p>

              <span className="task-count">
                {project.tasks.length} Tasks
              </span>

              <div className="card-buttons">
                <button
                  className="primary-btn"
                  onClick={() => selectProject(project.id)}
                >
                  Manage Tasks
                </button>

                <button
                  className="edit-btn"
                  onClick={() => editProject(project)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteProject(project.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProjectList;