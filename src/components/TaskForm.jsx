import { useEffect, useState } from "react";

function TaskForm({
  addTask,
  updateTask,
  editingTask,
  setEditingTask,
}) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDueDate(editingTask.dueDate);
      setStatus(editingTask.status);
    }
  }, [editingTask]);

  const getTodayDate = () => {
    return new Date().toISOString().split("T")[0];
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Task title cannot be empty");
      return;
    }

    if (!dueDate) {
      setError("Please select a due date");
      return;
    }

    if (dueDate < getTodayDate()) {
      setError("Due date must be today or in the future");
      return;
    }

    const taskData = {
      title,
      dueDate,
      status,
    };

    if (editingTask) {
      updateTask({
        id: editingTask.id,
        ...taskData,
      });
    } else {
      addTask(taskData);
    }

    resetForm();
  };

  const resetForm = () => {
    setTitle("");
    setDueDate("");
    setStatus("Pending");
    setError("");
    setEditingTask(null);
  };

  return (
    <div className="form-card">
      <h2>{editingTask ? "Edit Task" : "Add New Task"}</h2>

      <form onSubmit={handleSubmit}>
        {error && <p className="error-message">{error}</p>}

        <div className="task-form-grid">
          <div className="form-group">
            <label>Task Title</label>

            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Due Date</label>

            <input
              type="date"
              value={dueDate}
              min={getTodayDate()}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Status</label>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>
        </div>

        <div className="button-group">
          <button type="submit" className="primary-btn">
            {editingTask ? "Update Task" : "Add Task"}
          </button>

          {editingTask && (
            <button
              type="button"
              className="secondary-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default TaskForm;