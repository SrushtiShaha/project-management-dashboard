import { useEffect, useState } from "react";

function ProjectForm({
  addProject,
  updateProject,
  editingProject,
  setEditingProject,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingProject) {
      setTitle(editingProject.title);
      setDescription(editingProject.description);
    }
  }, [editingProject]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Project title is required");
      return;
    }

    if (editingProject) {
      updateProject({
        id: editingProject.id,
        title,
        description,
      });
    } else {
      addProject({
        title,
        description,
      });
    }

    setTitle("");
    setDescription("");
  };

  const cancelEdit = () => {
    setEditingProject(null);
    setTitle("");
    setDescription("");
  };

  return (
    <div className="form-card">
      <h2>{editingProject ? "Edit Project" : "Create New Project"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Project Title</label>

          <input
            type="text"
            placeholder="Enter project title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Description</label>

          <textarea
            placeholder="Enter project description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="button-group">
          <button type="submit" className="primary-btn">
            {editingProject ? "Update Project" : "Add Project"}
          </button>

          {editingProject && (
            <button
              type="button"
              className="secondary-btn"
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default ProjectForm;