import React, { useEffect, useState } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "../api";


const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    getTasks(setTasks);
  }, []);

  const handleAdd = () => {
    if (!newTitle.trim()) return;
    addTask(newTitle, setTasks);
    setNewTitle("");
  };

  const handleUpdate = (id) => {
    updateTask(id, { title: editTitle }, setTasks);
    setEditId(null);
    setEditTitle("");
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="New task..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <hr />

      {tasks.map((task) => (
        <div key={task.id} className="task-row">
          {editId === task.id ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
              <button onClick={() => handleUpdate(task.id)}>Save</button>
            </>
          ) : (
            <>
              <span className={task.completed ? "completed" : ""}>
                {task.title}
              </span>

              <div className="buttons">
                <button
                  onClick={() =>
                    updateTask(task.id, { completed: !task.completed }, setTasks)
                  }
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>

                <button
                  onClick={() => {
                    setEditId(task.id);
                    setEditTitle(task.title);
                  }}
                >
                  Edit
                </button>

                <button onClick={() => deleteTask(task.id, setTasks)}>
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default TaskManager;
