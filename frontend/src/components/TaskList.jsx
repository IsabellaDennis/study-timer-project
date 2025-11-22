import React, { useState, useEffect } from "react";
import axios from "axios";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [updatedTitle, setUpdatedTitle] = useState("");
  const [updatedDuration, setUpdatedDuration] = useState("");

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const startTimer = (task) => {
    alert("Timer starting for " + task.title);
  };

  const resetTimer = (task) => {
    alert("Timer reset for " + task.title);
  };

  const deleteTask = async (task) => {
    await axios.delete(`http://localhost:5000/api/tasks/${task._id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    fetchTasks();
  };

  const saveEdit = async (id) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      { title: updatedTitle, duration: updatedDuration },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setEditing(null);
    fetchTasks();
  };

  return (
    <div className="page-wrapper">
      <div className="card wide">
        <h2>Your Tasks</h2>

        {tasks.length === 0 ? (
          <p>No tasks added yet.</p>
        ) : (
          tasks.map((task) => (
            <div key={task._id} className="task-card">
              <h3>
                {editing === task._id ? (
                  <input
                    value={updatedTitle}
                    onChange={(e) => setUpdatedTitle(e.target.value)}
                  />
                ) : (
                  task.title
                )}

                <small>{task.duration}:00</small>
              </h3>

              <div className="task-buttons">
                {editing === task._id ? (
                  <>
                    <button onClick={() => saveEdit(task._id)}>Save</button>
                    <button
                      className="neutral"
                      onClick={() => setEditing(null)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startTimer(task)}>Start</button>
                    <button onClick={() => resetTimer(task)}>Reset</button>

                    {/* EDIT BUTTON NOW RED LIKE OTHERS */}
                    <button
                      onClick={() => {
                        setEditing(task._id);
                        setUpdatedTitle(task.title);
                        setUpdatedDuration(task.duration);
                      }}
                    >
                      Edit
                    </button>

                    <button onClick={() => deleteTask(task)}>Delete</button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
