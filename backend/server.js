require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const authRoute = require("./routes/auth");
const tasksRoute = require("./routes/tasks");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoute);
app.use("/api/tasks", tasksRoute);

db.connect((err) => {
  if (err) {
    console.log("❌ DB ERROR:", err);
  } else {
    console.log("✅ MySQL Connected!");
    app.listen(process.env.PORT, () =>
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    );
  }
});

