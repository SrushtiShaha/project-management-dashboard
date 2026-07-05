import { useState } from "react";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

function TaskDashboard({ project, updateTasks, goBack }) {
  const [editingTask, setEditingTask] = useState(null);

  // Count tasks by status
  const doneCount = project.tasks.filter(
    (task) => task.status === "Done"
  ).length;

  const progressCount = project.tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const pendingCount = project.tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  // Add new task
  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      ...task,
    };

    updateTasks([...project.tasks, newTask]);
  };

  // Update existing task
  const updateTask = (updatedTask) => {
    const updatedTasks = project.tasks.map((task) =>
      task.id === updatedTask.id ? updatedTask : task
    );

    updateTasks(updatedTasks);
    setEditingTask(null);
  };

  // Delete task
  const deleteTask = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmDelete) {
      const remainingTasks = project.tasks.filter(
        (task) => task.id !== id
      );

      updateTasks(remainingTasks);
    }
  };

  return (
    <div>
      <button className="back-btn" onClick={goBack}>
        ← Back to Projects
      </button>

      <div className="project-heading">
        <h2>{project.title}</h2>
        <p>{project.description}</p>
      </div>

      {/* Task Counters */}
      <div className="summary-grid">
        <div className="summary-card">
          <h3>{project.tasks.length}</h3>
          <p>Total Tasks</p>
        </div>

        <div className="summary-card">
          <h3>{doneCount}</h3>
          <p>Done</p>
        </div>

        <div className="summary-card">
          <h3>{progressCount}</h3>
          <p>In Progress</p>
        </div>

        <div className="summary-card">
          <h3>{pendingCount}</h3>
          <p>Pending</p>
        </div>
      </div>

      <TaskForm
        addTask={addTask}
        updateTask={updateTask}
        editingTask={editingTask}
        setEditingTask={setEditingTask}
      />

      <TaskList
        tasks={project.tasks}
        editTask={setEditingTask}
        deleteTask={deleteTask}
      />
    </div>
  );
}

export default TaskDashboard;