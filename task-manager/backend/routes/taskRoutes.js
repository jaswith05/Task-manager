import express from "express";
import Task from "../models/taskModel.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get tasks for logged-in user
router.get("/", protect, async (req, res) => {
  const tasks = await Task.find({ userId: req.user._id });
  res.json(tasks);
});

// Create task
router.post("/", protect, async (req, res) => {
  const { title, description } = req.body;
  const task = await Task.create({ userId: req.user._id, title, description });
  res.status(201).json(task);
});

// Update task
router.put("/:id", protect, async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  if (task.userId.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Forbidden" });
  task.title = req.body.title ?? task.title;
  task.description = req.body.description ?? task.description;
  task.status = req.body.status ?? task.status;
  const updated = await task.save();
  res.json(updated);
});

// Delete task
router.delete("/:id", protect, async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  if (task.userId.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Forbidden" });
  await task.remove();
  res.json({ message: "Task removed" });
});

export default router;
