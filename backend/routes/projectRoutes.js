
const express = require("express");
const router = express.Router();

const {
    addProject,
    getMyProjects,
    updateProject,
    deleteProject
} = require("../controller/projectController");

const authmiddleware = require("../middleware/authmiddleware");

// Add Project
router.post("/add", authmiddleware, addProject);

// Get My Projects
router.get("/my-projects", authmiddleware, getMyProjects);

// Update Project
router.put("/update/:id", authmiddleware, updateProject);

// Delete Project
router.delete("/delete/:id", authmiddleware, deleteProject);

module.exports = router;
