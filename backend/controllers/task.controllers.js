import Task from "../models/Task.js";
import ActivityLog from "../models/ActivityLog.js";

// Create Task (Manager only)
export const createTask = async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      createdBy: req.user.id
    });

    await ActivityLog.create({
      taskId: task._id,
      action: "Task Created",
      performedBy: req.user.id
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get Tasks for logged-in user
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user.id });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Task (status or details)
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });

    await ActivityLog.create({
      taskId: task._id,
      action: "Task Updated",
      performedBy: req.user.id
    });

    res.json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete Task
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    await ActivityLog.create({
      taskId: task._id,
      action: "Task Deleted",
      performedBy: req.user.id
    });

    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
