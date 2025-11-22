import React, { useEffect, useState } from "react";
import axios from "axios";
import TaskTimer from "../components/TaskTimer";
import { useNavigate } from "react-router-dom";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err?.response?.data || err);
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
      }
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleDelete = async (task) => {
    await axios.delete(`http://localhost:5000/api/tasks/${task.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchTasks();
  };

  const handleEdit = async (taskId, updates) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${taskId}`,
      updates,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchTasks();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="page-wrapper">

      <button
        className="logout-icon"
        onClick={handleLogout}
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          zIndex: 1000,
        }}
      >
        ⏻
      </button>

      <div className="card wide">
        <h2>Your Tasks</h2>

        {tasks.length === 0 ? (
          <p style={{ opacity: 0.9 }}>No tasks yet — add one first.</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="task-card">
              <h3>
                {task.title} <small>{task.duration}:00</small>
              </h3>

              <div className="task-buttons">
                <TaskTimer duration={task.duration} taskTitle={task.title} />

                <button
                  className="neutral"
                  onClick={() => {
                    const newTitle = prompt("Edit title", task.title);
                    if (newTitle === null) return;

                    const newDurationStr = prompt(
                      "Duration (minutes)",
                      String(task.duration)
                    );
                    if (newDurationStr === null) return;

                    const newDuration = parseInt(newDurationStr) || task.duration;

                    handleEdit(task.id, {
                      title: newTitle,
                      duration: newDuration,
                    });
                  }}
                >
                  Edit
                </button>

                <button onClick={() => handleDelete(task)}>Delete</button>
              </div>
            </div>
          ))
        )}

        <div style={{ marginTop: 12 }}>
          <button className="secondary" onClick={() => navigate("/add-task")}>
            ← Back to Add Task
          </button>
        </div>
      </div>

    </div>
  );
}
