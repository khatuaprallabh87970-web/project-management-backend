const express = require("express");
const {
  createTask,
  getTasksByProject,
  updateTaskStatus,
  deleteTask,
  assignTask,
  addComment,
  getTaskComments,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Create task
router.post("/", protect, createTask);

router.get("/project/:projectId", protect, getTasksByProject);

router.patch("/:taskId/status", protect, updateTaskStatus);

router.delete("/:taskId", protect, deleteTask);

router.patch("/:taskId/assign", protect, assignTask);

router.post("/:taskId/comments", protect, addComment);

router.get("/:taskId/comments", protect, getTaskComments);

module.exports = router;
