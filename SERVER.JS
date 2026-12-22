
const express = require("express");
const app = express();

app.use(express.json());

let tasks = [
  { id: 1, title: "Learn REST API", completed: false },
  { id: 2, title: "Practice Postman", completed: true }
];

let nextId = 3;

// GET: View all tasks
app.get("/api/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// GET: View one task
app.get("/api/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.status(200).json(task);
});

// POST: Add a new task
app.post("/api/tasks", (req, res) => {
  const { title, completed = false } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "Title is required" });
  }

  if (typeof completed !== "boolean") {
    return res.status(400).json({ error: "Invalid completed value" });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    completed
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT: Update a task
app.put("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, completed } = req.body;

  if (typeof title !== "string" || !title.trim() ||
      typeof completed !== "boolean") {
    return res.status(400).json({ error: "Valid title and completed are required" });
  }

  tasks[index] = { id, title: title.trim(), completed };
  res.status(200).json(tasks[index]);
});

// DELETE: Remove a task
app.delete("/api/tasks/:id", (req, res) => {
  const index = tasks.findIndex(
    t => t.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(index, 1);
  res.status(204).send();
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
