
import { Route, Routes } from "react-router-dom";

import Projects from './pages/projects';
import Login from './pages/login';
import Tasks from './pages/tasks';
import Dashboard from './pages/dashboard';
import Register from './pages/register';
import Clients from './pages/clients';
import Team from './pages/team';
import Calendar from './pages/calendar';
import Settings from './pages/settings';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/team" element={<Team />} />
            <Route path="/settings" element={<Settings />} />
        </Routes>
    );
}

export default App;
