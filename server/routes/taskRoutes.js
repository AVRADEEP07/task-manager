const express = require('express');
const router = express.Router();
const { tasks } = require('../models/Task');

// CREATE a task
router.post('/', (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    // Generate a simple unique ID
    const id = Date.now().toString() + Math.random().toString(36).substring(7);

    const newTask = {
      _id: id,
      id: id, // For frontend flexibility
      title,
      description,
      status: status || 'Pending',
      dueDate,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// READ all tasks
router.get('/', (req, res) => {
  try {
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// READ a single task by ID
router.get('/:id', (req, res) => {
  try {
    const task = tasks.find(t => t._id === req.params.id || t.id === req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE a task
router.put('/:id', (req, res) => {
  try {
    const taskIndex = tasks.findIndex(t => t._id === req.params.id || t.id === req.params.id);

    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Update the task and preserve existing fields that aren't being updated
    tasks[taskIndex] = {
      ...tasks[taskIndex],
      ...req.body,
      updatedAt: new Date()
    };

    res.status(200).json(tasks[taskIndex]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE a task
router.delete('/:id', (req, res) => {
  try {
    const taskIndex = tasks.findIndex(t => t._id === req.params.id || t.id === req.params.id);
    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    tasks.splice(taskIndex, 1);
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.post('/', (req, res) => {
  // We manually extract the fields to be 100% sure
  const { title, description } = req.body;

  const newTask = {
    id: Date.now(),
    title: title || "No Title",
    description: description || ""
  };

  tasks.push(newTask);
  console.log("Task added to array:", newTask); // Check your terminal for this!
  res.status(201).json(newTask);
});
router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.delete('/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});





module.exports = router;
