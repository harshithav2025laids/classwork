
import { useState, useEffect } from "react";
import API from "../components/api";

function Projects() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [projects, setProjects] = useState([]);
  const [message, setMessage] = useState("");
  const [editId, setEditId] = useState(null);

  async function addProject(e) {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/api/projects/add",
        { title, description, status, startDate, endDate },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("Project added successfully!");
      clearForm();
      getProjects();
    } catch (error) {
      console.log(error.response?.data || error);
      setMessage("Project adding failed");
    }
  }

  async function getProjects() {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/api/projects/my-projects", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setProjects(response.data.projects);
    } catch (error) {
      console.log(error.response?.data || error);
    }
  }

  function editProject(project) {
    setEditId(project._id);
    setTitle(project.title);
    setDescription(project.description || "");
    setStatus(project.status);
    setStartDate(
      project.startDate
        ? new Date(project.startDate).toISOString().split("T")[0]
        : ""
    );
    setEndDate(
      project.endDate
        ? new Date(project.endDate).toISOString().split("T")[0]
        : ""
    );
    setMessage("Editing project...");
  }

  async function updateProject(e) {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/api/projects/update/${editId}`,
        { title, description, status, startDate, endDate },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("Project updated successfully!");
      clearForm();
      getProjects();
    } catch (error) {
      console.log(error.response?.data || error);
      setMessage("Project update failed");
    }
  }

  async function deleteProject(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/api/projects/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setMessage("Project deleted successfully!");

      if (editId === id) {
        clearForm();
      }

      getProjects();
    } catch (error) {
      console.log(error.response?.data || error);
      setMessage("Project deletion failed");
    }
  }

  function clearForm() {
    setTitle("");
    setDescription("");
    setStatus("Pending");
    setStartDate("");
    setEndDate("");
    setEditId(null);
  }

  useEffect(() => {
    getProjects();
  }, []);

  return (
    <div>
      <h2>My Projects</h2>

      <form onSubmit={editId ? updateProject : addProject}>
        <input
          type="text"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Project Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update Project" : "Add Project"}
        </button>

        {editId && (
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        )}
      </form>

      <p>{message}</p>

      <h3>My Project List</h3>

      {projects.map((project) => (
        <div key={project._id}>
          <h4>{project.title}</h4>
          <p>{project.description}</p>
          <p>Status: {project.status}</p>
          <p>Start Date: {project.startDate}</p>
          <p>End Date: {project.endDate}</p>

          <button onClick={() => editProject(project)}>
            Edit
          </button>

          <button onClick={() => deleteProject(project._id)}>
            Delete
          </button>

          <hr />
        </div>
      ))}

      {projects.length === 0 && <p>No projects available</p>}
    </div>
  );
}

export default Projects;
