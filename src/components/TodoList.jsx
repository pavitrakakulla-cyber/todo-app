import React from "react";

export default function TodoList({
  todos,
  deleteTodo,
  toggleTodo,
}) {
  return (
    <div>
      {todos.length === 0 ? (
        <h5 className="text-center text-muted">
          No Tasks Available
        </h5>
      ) : (
        todos.map((todo) => (
          <div className="todo-item" key={todo.id}>
            <span
              className={
                todo.completed
                  ? "completed-task"
                  : ""
              }
            >
              {todo.text}
            </span>

            <div>
              <button
                className="btn btn-success btn-sm me-2"
                onClick={() => toggleTodo(todo.id)}
              >
                ✔
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => deleteTodo(todo.id)}
              >
                🗑
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}