
import { useEffect, useState } from "react";
import API from "../components/api";

function Settings() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        getProfile();
    }, []);

    async function getProfile() {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get("/api/users/profile", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setName(response.data.user.name || "");
            setEmail(response.data.user.email || "");
            setAge(response.data.user.age || "");

        } catch (error) {
            console.log(error.response?.data || error);
            setMessage("Unable to load user details");
        }
    }

    async function updateProfile(e)...API. {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await API.patch(
                "/api/users/updateuser",
                {
                    name,
                    email,
                    age
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Profile updated successfully!");

            const savedUser = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            savedUser.name = response.data.user.name;
            savedUser.email = response.data.user.email;

            localStorage.setItem("user", JSON.stringify(savedUser));

        } catch (error) {
            console.log(error.response?.data || error);
            setMessage(
                error.response?.data?.message || "Profile update failed"
            );
        }
    }

    return (
        <div>
            <h2>Settings</h2>

            <h3>Account Details</h3>

            <form onSubmit={updateProfile}>

                <label>Name</label>
                <br />
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <br /><br />

                <label>Email</label>
                <br />
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <br /><br />

                <label>Age</label>
                <br />
                <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                />

                <br /><br />

                <button type="submit">
                    Save Changes
                </button>

            </form>

            <p>{message}</p>
        </div>
    );
}

export default Settings;
