
import { Route, Routes } from "react-router-dom";

import Projects from "./pages/projects";
import Login from "./pages/login";
import Tasks from "./pages/tasks";
import Dashboard from "./pages/dashboard";
import Register from "./pages/register";
import Profile from "./pages/profile";
import Settings from "./pages/settings";

import Admin from "./pages/admin/adminlayout";
import Adashboard from "./pages/admin/adashboard";
import Userdetails from "./pages/admin/userDetails";
import Setting from "./pages/admin/setting";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/task" element={<Tasks />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<Settings />} />

      <Route path="/admin" element={<Admin />}>
        <Route path="adashboard" element={<Adashboard />} />
        <Route path="userdetails" element={<Userdetails />} />
        <Route path="setting" element={<Setting />} />
      </Route>
    </Routes>
  );
}

export default App;
