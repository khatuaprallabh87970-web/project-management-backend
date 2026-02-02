const Project = require("../models/Project");
const mongoose = require("mongoose");

//
// @desc    Create new project
// @route   POST /api/projects
// @access  Private
//
const createProject = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Project title is required" });
    }

    const project = await Project.create({
      title,
      description,
      owner: req.user._id,
      members: [req.user._id],
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//
// @desc    Get all projects for logged-in user
// @route   GET /api/projects
// @access  Private
//
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      members: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//
// @desc    Get single project by ID
// @route   GET /api/projects/:id
// @access  Private
//
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const isMember =
      project.owner.toString() === req.user._id.toString() ||
      project.members.includes(req.user._id);

    if (!isMember) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addProjectMember = async (req, res) => {
  try {
    const { userId } = req.body;
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Only owner can add members
    if (project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only owner can add members" });
    }

    if (project.members.some(
  memberId => memberId.toString() === userId
)) {
  return res.status(400).json({ message: "User already a member" });
}

    project.members.push(new mongoose.Types.ObjectId(userId));
    await project.save();

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProjectMembers = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId)
      .populate("members", "name email");

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const isMember =
      project.owner.toString() === req.user._id.toString() ||
      project.members.some(
        member => member._id.toString() === req.user._id.toString()
      );

    if (!isMember) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(project.members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  addProjectMember,
  getProjectMembers,
};
