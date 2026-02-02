const express = require("express");
const router = express.Router();

const {
  createProject,
  getProjects,
  getProjectById,
  addProjectMember,
  getProjectMembers,
} = require("../controllers/projectController");

const { protect } = require("../middleware/authMiddleware");

// Create project
router.post("/", protect, createProject);

// Get all projects of logged-in user
router.get("/", protect, getProjects);

// Get single project by ID
router.get("/:id", protect, getProjectById);

router.post("/:projectId/members", protect, addProjectMember);

router.get("/:projectId/members", protect, getProjectMembers);

module.exports = router;
