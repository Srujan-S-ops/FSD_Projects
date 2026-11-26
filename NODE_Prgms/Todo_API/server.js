const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Built-in middleware to parse JSON request bodies
app.use(express.json());

// In-memory data store
let tasks = [
  { id: 1, title: "Learn Express.js" },
  { id: 2, title: "Build a REST API" },
];
let nextId = 3;

// GET /tasks - view all tasks
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// POST /tasks - add a new task
app.post("/tasks", (req, res) => {
  const title = req.body && req.body.title;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Task 'title' is required" });
  }

  const newTask = { id: nextId++, title: title.trim() };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// DELETE /tasks/:id - delete a task by its ID
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Task ID must be a number" });
  }

  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Task with id ${id} not found` });
  }

  const [deleted] = tasks.splice(index, 1);
  res.status(200).json({ message: "Task deleted", task: deleted });
});

// Fallback for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`To-Do API running at http://localhost:${PORT}`);
});
