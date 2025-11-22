import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import TaskTimer from "../components/TaskTimer";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (!token) navigate("/");
    fetchTasks();
  }, []);

  const handleAddTask = async (e) => {
    e.preventDefault();
    const title = e.target.elements.task.value.trim();
    const duration = parseInt(e.target.elements.duration.value) || 25;
    if (!title) return;
    try {
      await axios.post(
        "http://localhost:5000/api/tasks",
        { title, duration },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      e.target.reset();
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
  };

  const handleUpdateTask = async (e) => {
    e.preventDefault();
    const title = e.target.elements.editTitle.value.trim();
    const duration = parseInt(e.target.elements.editDuration.value) || 25;

    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${editingTask._id}`,
        { title, duration },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteTask = async (task) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${task._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 0,
        margin: 0,
      }}
    >
      {/* Outer card */}
      <div
        style={{
          background: "rgba(120, 100, 220, 0.45)",
          borderRadius: "18px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          padding: "50px 45px",
          width: "550px",
          color: "#fff",
          textAlign: "center",
          backdropFilter: "blur(20px)",
          overflowY: "auto",
          maxHeight: "95vh",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>
          Welcome, {localStorage.getItem("username")}
        </h2>

        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "12px",
            background: "linear-gradient(45deg, #ff416c, #ff4b2b)",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
            marginBottom: "25px",
          }}
        >
          Logout
        </button>

        {/* Add Task Form */}
        <form
          onSubmit={handleAddTask}
          style={{
            background: "rgba(255,255,255,0.15)",
            borderRadius: "16px",
            padding: "35px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
            marginBottom: "30px",
            width: "95%",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          <input
            type="text"
            name="task"
            placeholder="New Task"
            required
            style={{
              width: "100%",
              padding: "14px 16px",
              border: "none",
              borderRadius: "12px",
              outline: "none",
              fontSize: "17px",
              marginBottom: "12px",
            }}
          />
          <input
            type="number"
            name="duration"
            placeholder="Duration (minutes)"
            min="1"
            style={{
              width: "100%",
              padding: "14px 16px",
              border: "none",
              borderRadius: "12px",
              outline: "none",
              fontSize: "17px",
              marginBottom: "12px",
            }}
          />
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              border: "none",
              borderRadius: "12px",
              background: "linear-gradient(45deg, #ff416c, #ff4b2b)",
              color: "#fff",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >
            Add Task
          </button>
        </form>

        {/* Task List */}
        <div>
          {tasks.map((task) => (
            <div
              key={task._id}
              style={{
                background: "rgba(255,255,255,0.15)",
                borderRadius: "16px",
                padding: "25px",
                boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
                marginBottom: "25px",
                width: "95%",
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              {editingTask && editingTask._id === task._id ? (
                <form
                  onSubmit={handleUpdateTask}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  <input
                    name="editTitle"
                    defaultValue={task.title}
                    required
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      borderRadius: "12px",
                      border: "none",
                      outline: "none",
                      fontSize: "17px",
                    }}
                  />
                  <input
                    name="editDuration"
                    type="number"
                    defaultValue={task.duration}
                    min="1"
                    style={{
                      width: "100%",
                      padding: "14px 16px",
                      borderRadius: "12px",
                      border: "none",
                      outline: "none",
                      fontSize: "17px",
                    }}
                  />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: "12px",
                      marginTop: "10px",
                      flexWrap: "wrap",
                    }}
                  >
                    <button type="submit">Save</button>
                    <button type="button" onClick={() => setEditingTask(null)}>
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <TaskTimer
                  duration={task.duration}
                  taskTitle={task.title}
                  onEdit={() => handleEditClick(task)}
                  onDelete={() => deleteTask(task)}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
