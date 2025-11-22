const db = require("../config/db");

module.exports = {
  getTasks: (userId) =>
    db.promise().query("SELECT * FROM tasks WHERE userId = ?", [userId]),

  addTask: (userId, title, duration) =>
    db.promise().query(
      "INSERT INTO tasks (userId, title, duration) VALUES (?, ?, ?)",
      [userId, title, duration]
    ),

  updateTask: (id, title, duration, completed) =>
    db.promise().query(
      "UPDATE tasks SET title=?, duration=?, completed=? WHERE id=?",
      [title, duration, completed, id]
    ),

  deleteTask: (id) =>
    db.promise().query("DELETE FROM tasks WHERE id=?", [id]),
};
