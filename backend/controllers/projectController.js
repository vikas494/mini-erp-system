import Project from '../models/Project.js';

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private
export const getProjects = async (req, res) => {
  try {
    // For now, let's fetch all projects. Later we can filter by user role/assignment
    const projects = await Project.find().sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private (Admin/Manager)
export const createProject = async (req, res) => {
  try {
    const { name, description, deadline } = req.body;

    const project = await Project.create({
      name,
      description,
      deadline,
      createdBy: req.user._id, // Got this from our protect middleware!
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};