
const Project = require("../models/project");

// Add Project
const addProject = async (req, res) => {
    try {
        const { title, description, status, startDate, endDate } = req.body;

        const project = await Project.create({
            title,
            description,
            status,
            startDate,
            endDate,
            user: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Project added successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get My Projects
const getMyProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            user: req.user.id
        });

        res.status(200).json({
            success: true,
            projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Project
const updateProject = async (req, res) => {
    try {
        const { title, description, status, startDate, endDate } = req.body;

        const project = await Project.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                title,
                description,
                status,
                startDate,
                endDate
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Project
const deleteProject = async (req, res) => {
    try {
        const project = await Project.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addProject,
    getMyProjects,
    updateProject,
    deleteProject
};
