import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AddTask from "./pages/AddTask";
import TaskList from "./pages/TaskList";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/add-task" element={<AddTask />} />
      <Route path="/tasks" element={<TaskList />} />
    </Routes>
  );
}
