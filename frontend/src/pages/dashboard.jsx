
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Dashboard() {
    const location = useLocation();
    const navigate = useNavigate();

    const [userdata, setUserdata] = useState(null);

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

    if (!userdata) {
        return <div>User details loading...</div>;
    }

    return (
        <>
            <h2>Dashboard</h2>

            <div>Name: {userdata.name}</div>
            <div>Email: {userdata.email}</div>

            <button onClick={() => navigate("/profile")}>
                My Profile
            </button>

            <button onClick={() => navigate("/login")}>
                Logout
            </button>
        </>
    );
}

export default Dashboard;
