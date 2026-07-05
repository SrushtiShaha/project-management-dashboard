import { useState } from "react";

function TaskList({ tasks, editTask, deleteTask }) {
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortOrder, setSortOrder] = useState("asc");

  const filteredTasks = tasks.filter((task) => {
    if (filterStatus === "All") {
      return true;
    }

    return task.status === filterStatus;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortOrder === "asc") {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }

    return new Date(b.dueDate) - new Date(a.dueDate);
  });

  return (
    <div className="tasks-section">
      <div className="task-list-header">
        <h2>Tasks</h2>

        <div className="controls">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">Due Date: Earliest First</option>
            <option value="desc">Due Date: Latest First</option>
          </select>
        </div>
      </div>

      {sortedTasks.length === 0 ? (
        <div className="empty-message">
          <p>No tasks found.</p>
        </div>
      ) : (
        <div className="task-list">
          {sortedTasks.map((task) => (
            <div className="task-card" key={task.id}>
              <div className="task-info">
                <h3>{task.title}</h3>
                <p>Due: {task.dueDate}</p>

                <span
                  className={`status ${task.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {task.status}
                </span>
              </div>

              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() => editTask(task)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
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

export default TaskList;