// routes/tasks.js

const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// Create a new task
router.post("/tasks", (req, res) => {
  const newTask = Task.create(req.body);
  res.status(201).json(newTask);
});

// Update a task by ID
router.put("/tasks/:id", (req, res) => {
  const updatedTask = Task.update(req.params.id, req.body);
  if (!updatedTask) return res.status(404).json({ message: "Task not found" });
  res.status(200).json(updatedTask);
});

// Delete a task by ID
router.delete("/tasks/:id", (req, res) => {
  const deleted = Task.delete(req.params.id);
  if (!deleted) return res.status(404).json({ message: "Task not found" });
  res.status(204).send();
});

// Optional: view all tasks
router.get("/tasks", (req, res) => {
  res.json(Task.getAll());
});

// Test route
router.get("/test", (req, res) => {
  res.send("✅ Task routes working!");
});

module.exports = router;
