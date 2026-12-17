const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory storage (resets when the container restarts)
let tasks = [
  { id: 1, title: "Build the Docker image", done: true },
  { id: 2, title: "Push the image to Docker Hub", done: false },
];
let nextId = 3;

// Health check
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    uptimeSeconds: Math.round(process.uptime()),
    node: process.version,
  });
});

// List tasks
app.get("/api/tasks", (req, res) => res.json(tasks));

// Create task
app.post("/api/tasks", (req, res) => {
  const title = (req.body.title || "").trim();
  if (!title) return res.status(400).json({ error: "title is required" });
  const task = { id: nextId++, title, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

// Toggle done / update title
app.put("/api/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: "task not found" });
  if (typeof req.body.done === "boolean") task.done = req.body.done;
  if (typeof req.body.title === "string" && req.body.title.trim())
    task.title = req.body.title.trim();
  res.json(task);
});

// Delete task
app.delete("/api/tasks/:id", (req, res) => {
  const before = tasks.length;
  tasks = tasks.filter((t) => t.id !== Number(req.params.id));
  if (tasks.length === before)
    return res.status(404).json({ error: "task not found" });
  res.status(204).end();
});

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`TaskFlow running on http://localhost:${PORT}`);
});

// Graceful shutdown so `docker stop` is fast and clean
["SIGTERM", "SIGINT"].forEach((sig) =>
  process.on(sig, () => {
    console.log(`${sig} received, shutting down...`);
    server.close(() => process.exit(0));
  })
);
