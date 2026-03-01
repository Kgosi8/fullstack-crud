import { useState, useEffect } from "react";
import axios from "axios";
import {
  FaPlus,
  FaTrash,
  FaMoon,
  FaSun,
  FaCheckCircle,
  FaEdit,
} from "react-icons/fa";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // EDIT STATES
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDate, setEditDate] = useState("");

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;

    await axios.post(API, { title, dueDate, completed: false });

    setTitle("");
    setDueDate("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await axios.put(`${API}/${task._id}`, {
      completed: !task.completed,
    });
    fetchTasks();
  };

  // OPEN EDIT MODAL
  const openEdit = (task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditDate(task.dueDate?.split("T")[0] || "");
  };

  // SAVE EDIT
  const saveEdit = async () => {
    await axios.put(`${API}/${editingTask._id}`, {
      title: editTitle,
      dueDate: editDate,
    });

    setEditingTask(null);
    fetchTasks();
  };

  return (
    <div className={darkMode ? "container dark" : "container"}>
      <div className="card">
        <div className="header">
          <h1>Task Manager</h1>

          <button
            className="dark-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        <p className="subtitle">Stay organized and productive</p>

        <div className="input-group">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title..."
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <button onClick={addTask}>
            <FaPlus />
          </button>
        </div>

        <ul className="task-list">
          {tasks.map((task) => (
            <li
              key={task._id}
              className={`task-item ${task.completed ? "done" : ""}`}
            >
              <div className="task-info">
                <span onClick={() => toggleTask(task)}>
                  {task.title}
                </span>

                {task.dueDate && (
                  <small>
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </small>
                )}
              </div>

              <div className="actions">
                <FaEdit
                  className="edit-icon"
                  onClick={() => openEdit(task)}
                />

                {task.completed && (
                  <FaCheckCircle className="status-icon" />
                )}

                <FaTrash
                  className="delete-icon"
                  onClick={() => deleteTask(task._id)}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* EDIT MODAL */}
      {editingTask && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Edit Task</h2>

            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />

            <input
              type="date"
              value={editDate}
              onChange={(e) => setEditDate(e.target.value)}
            />

            <div className="modal-buttons">
              <button onClick={saveEdit}>Save</button>
              <button
                className="cancel-btn"
                onClick={() => setEditingTask(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;