import React, { useState } from "react";

export default function TodoForm({ addTodo }) {
  const [task, setTask] = useState("");

  const handleSubmit = () => {
    if (!task.trim()) return;

    addTodo(task);
    setTask("");
  };

  return (
    <div className="input-section">
      <input
        type="text"
        className="form-control"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button
        className="btn btn-primary"
        onClick={handleSubmit}
      >
        Add Task
      </button>
    </div>
  );
}