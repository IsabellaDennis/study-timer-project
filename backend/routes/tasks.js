const router = require("express").Router();
const jwt = require("jsonwebtoken");
const Task = require("../models/Task");

const verifyToken = (req, res, next) => {
  const header = req.headers["authorization"];
  if (!header) return res.status(401).json({ message: "No token" });

  const token = header.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid token" });
    req.userId = decoded.id;
    next();
  });
};

router.get("/", verifyToken, async (req, res) => {
  const [rows] = await Task.getTasks(req.userId);
  res.json(rows);
});

router.post("/", verifyToken, async (req, res) => {
  const { title, duration } = req.body;
  await Task.addTask(req.userId, title, duration);
  res.json({ message: "Task added" });
});

router.put("/:id", verifyToken, async (req, res) => {
  const { id } = req.params;
  const { title, duration, completed } = req.body;
  await Task.updateTask(id, title, duration, completed);
  res.json({ message: "Task updated" });
});

router.delete("/:id", verifyToken, async (req, res) => {
  const { id } = req.params;
  await Task.deleteTask(id);
  res.json({ message: "Task deleted" });
});

module.exports = router;
