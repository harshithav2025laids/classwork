
const Task = require("../models/task");

// Add Task
const addTask = async (req, res) => {
    try {
        const { title, description, status, dueDate } = req.body;

        const task = await Task.create({
            title,
            description,
            status,
            dueDate,
            user: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Task added successfully",
            task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get My Tasks
const getMyTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            user: req.user.id
        });

        res.status(200).json({
            success: true,
            tasks
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addTask,
    getMyTasks
};
