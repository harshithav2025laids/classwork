
const express = require("express");
const router = express.Router();

const authmiddleware = require("../middleware/authmiddleware");

const {
    addTask,
    getMyTasks
} = require("../controller/taskController");

// Add Task
router.post("/add", authmiddleware, addTask);

// Get My Tasks
router.get("/my-tasks", authmiddleware, getMyTasks);

module.exports = router;
