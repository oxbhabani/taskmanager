const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://bhabanibhabani2008_db_user:3WK3GEgzpmBi2iOE@cluster0.eamupji.mongodb.net/taskdb?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.log("❌ MongoDB Connection Error");
    console.log(err);
  });

app.get("/", (req, res) => {
  res.send("Server is running");
});

const taskRoutes = require("./routes/route");
app.use("/api/tasks", taskRoutes);

app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});