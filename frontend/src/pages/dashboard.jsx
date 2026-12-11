
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../components/api";

function Dashboard() {
    const location = useLocation();
    const navigate = useNavigate();

    const [userdata, setUserdata] = useState(null);
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        if (location.state) {
            setUserdata(location.state);
        } else {
            const savedUser = localStorage.getItem("user");
            if (savedUser) {
                setUserdata(JSON.parse(savedUser));
            }
        }
    }, [location.state]);

    useEffect(() => {
        async function getDashboardData() {
            try {
                const token = localStorage.getItem("token");

                const config = {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                };

                const projectResponse = await API.get(
                    "/api/projects/my-projects",
                    config
                );

                const taskResponse = await API.get(
                    "/api/tasks/my-tasks",
                    config
                );

                setProjects(projectResponse.data.projects || []);
                setTasks(taskResponse.data.tasks || []);

            } catch (error) {
                console.log(error.response?.data || error);
            }
        }

        getDashboardData();
    }, []);

    if (!userdata) {
        return <div>User details loading...</div>;
    }

    const pendingProjects = projects.filter(
        project => project.status === "Pending"
    ).length;

    const progressProjects = projects.filter(
        project => project.status === "In Progress"
    ).length;

    const completedProjects = projects.filter(
        project => project.status === "Completed"
    ).length;

    return (
        <div>
            <h2>Dashboard</h2>

            <h3>Welcome, {userdata.name}</h3>
            <p>Email: {userdata.email}</p>

            <h3>Project Summary</h3>

            <div>
                <h4>Total Projects</h4>
                <p>{projects.length}</p>
            </div>

            <div>
                <h4>Pending Projects</h4>
                <p>{pendingProjects}</p>
            </div>

            <div>
                <h4>In Progress Projects</h4>
                <p>{progressProjects}</p>
            </div>

            <div>
                <h4>Completed Projects</h4>
                <p>{completedProjects}</p>
            </div>

            <h3>Task Summary</h3>

            <div>
                <h4>Total Tasks</h4>
                <p>{tasks.length}</p>
            </div>

            <h3>Recent Projects</h3>

            {projects.slice(-5).reverse().map(project => (
                <div key={project._id}>
                    <h4>{project.title}</h4>
                    <p>Status: {project.status}</p>
                </div>
            ))}

            {projects.length === 0 && (
                <p>No projects available</p>
            )}

            <button onClick={() => navigate("/profile")}>
                My Profile
            </button>

            <button onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
            }}>
                Logout
            </button>
        </div>
    );
}

export default Dashboard;
