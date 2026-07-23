import React, { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Complete React Project", completed: false },
    { id: 2, text: "Study JavaScript", completed: true },
    { id: 3, text: "Prepare Presentation", completed: false },
  ]);

  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    if (newTask.trim() === "") return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: newTask,
        completed: false,
      },
    ]);

    setNewTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const editTask = (id) => {
    const updated = prompt(
      "Edit Task",
      tasks.find((task) => task.id === id).text
    );

    if (updated) {
      setTasks(
        tasks.map((task) =>
          task.id === id ? { ...task, text: updated } : task
        )
      );
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "Arial",
        background: "linear-gradient(135deg,#f5f7fa,#dfe9f3)",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "220px",
          background: "#6C63FF",
          color: "white",
          padding: "30px 20px",
        }}
      >
        <h2 style={{ textAlign: "center" }}>📝 Tasker</h2>

        <div style={{ marginTop: "40px" }}>
          <p
            style={{
              background: "#8c84ff",
              padding: "12px",
              borderRadius: "10px",
            }}
          >
            📋 Tasks
          </p>

          <p style={{ padding: "12px" }}>📂 Categories</p>

          <p style={{ padding: "12px" }}>⚙ Settings</p>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "40px" }}>
        <h1
          style={{
            textAlign: "center",
            color: "#444",
            marginBottom: "30px",
          }}
        >
          All Your Tasks
        </h1>

        {/* Filter */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("done")}>Done</button>
          <button onClick={() => setFilter("pending")}>Pending</button>
        </div>

        {/* Tasks */}
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            style={{
              background: "white",
              padding: "18px",
              borderRadius: "15px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "15px",
              boxShadow: "0 4px 10px rgba(0,0,0,.1)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />

              <span
                style={{
                  fontSize: "18px",
                  textDecoration: task.completed
                    ? "line-through"
                    : "none",
                  color: task.completed ? "gray" : "#222",
                }}
              >
                {task.text}
              </span>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => editTask(task.id)}
                style={{
                  background: "#00b894",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                ✏
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                style={{
                  background: "#ff5252",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                🗑
              </button>
            </div>
          </div>
        ))}

        {/* Add Task */}
        <div
          style={{
            display: "flex",
            marginTop: "30px",
            gap: "10px",
          }}
        >
          <input
            type="text"
            placeholder="Add new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            style={{
              flex: 1,
              padding: "15px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              fontSize: "16px",
            }}
          />

          <button
            onClick={addTask}
            style={{
              background: "#6C63FF",
              color: "white",
              border: "none",
              padding: "15px 25px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            ➕ Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;