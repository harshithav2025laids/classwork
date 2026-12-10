
import { useState, useEffect } from "react";
import API from "../components/api";

function Task() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [tasks, setTasks] = useState([]);
    const [message, setMessage] = useState("");

    async function addTask(e) {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/tasks/add",
                {
                    title,
                    description,
                    dueDate
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Task added successfully!");

            setTitle("");
            setDescription("");
            setDueDate("");

            getTasks();

        } catch (error) {
            console.log(error.response?.data || error);
            setMessage("Task adding failed");
        }
    }

    async function getTasks() {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/api/tasks/my-tasks",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTasks(response.data.tasks);

        } catch (error) {
            console.log(error.response?.data || error);
        }
    }

    useEffect(() => {
        getTasks();
    }, []);

    return (
        <div>
            <h2>My Tasks</h2>

            <form onSubmit={addTask}>

                <input
                    type="text"
                    placeholder="Task Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <br /><br />

                <textarea
                    placeholder="Task Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <br /><br />

                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Add Task
                </button>

            </form>

            <p>{message}</p>

            <h3>My Task List</h3>

            {tasks.map((task) => (
                <div key={task._id}>
                    <h4>{task.title}</h4>
                    <p>{task.description}</p>
                    <p>Status: {task.status}</p>
                    <p>Due Date: {task.dueDate
                        ? new Date(task.dueDate).toLocaleDateString()
                        : "No deadline"}
                    </p>
                </div>
            ))}

            {tasks.length === 0 && (
                <p>No tasks available</p>
            )}

        </div>
    );
}

export default Task;
