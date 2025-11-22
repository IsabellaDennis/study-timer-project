import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [duration, setDuration] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/tasks",
        { title, duration },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle("");
      setDuration("");
      navigate("/tasks");
    } catch (err) {
      alert("Failed to add task.");
      console.error(err?.response?.data || err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="center-screen">

      {/* TOP RIGHT LOGOUT BUTTON */}
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "flex-end",
          position: "absolute",
          top: "20px",
          right: "20px",
        }}
      >
        <button className="logout-icon" onClick={handleLogout}>⏻</button>
        
      </div>

      {/* MAIN CARD */}
      <div className="glass-card wide">
        <h2>Add New Task</h2>

        <form onSubmit={handleAdd}>
          <input
            type="text"
            placeholder="Task Name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Enter minutes"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            min="1"
            required
          />

          <button type="submit" style={{ marginBottom: "15px" }}>
            Add Task
          </button>
        </form>

        <button
          className="secondary"
          onClick={() => navigate("/tasks")}
          style={{ marginTop: "10px", marginBottom: "10px" }}
        >
          View Tasks →
        </button>
      </div>
    </div>
  );
}