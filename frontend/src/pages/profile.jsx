
import { useState, useEffect } from "react";
import API from "../components/api";

function Profile() {
    const [photo, setPhoto] = useState(null);
    const [photoUrl, setPhotoUrl] = useState("");
    const [message, setMessage] = useState("");
    const [user, setUser] = useState(null);

    useEffect(() => {
        getProfile();
    }, []);

    async function getProfile() {
        try {
            const token = localStorage.getItem("token");

            const response = await API.get(
                "/api/users/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUser(response.data.user);
            setPhotoUrl(response.data.user.profilePhotoUrl || "");

        } catch (error) {
            console.log(error.response?.data || error);
            setMessage("Unable to load profile");
        }
    }

    async function handleUpload(e) {
        e.preventDefault();

        if (!photo) {
            setMessage("Please select a photo");
            return;
        }

        try {
            const formData = new FormData();
            formData.append("photo", photo);

            const token = localStorage.getItem("token");

            const response = await API.post(
                "/api/users/upload-photo",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setPhotoUrl(response.data.photoUrl);
            setMessage("Photo uploaded successfully!");

            getProfile();

        } catch (error) {
            console.log(error.response?.data || error);
            setMessage("Photo upload failed");
        }
    }

    return (
        <div>
            <h2>My Profile</h2>

            {user && (
                <div>
                    <h3>Name: {user.name}</h3>
                    <p>Email: {user.email}</p>
                </div>
            )}

            {photoUrl && (
                <img
                    src={photoUrl}
                    alt="Profile"
                    width="150"
                    height="150"
                    style={{
                        borderRadius: "50%",
                        objectFit: "cover"
                    }}
                />
            )}

            <form onSubmit={handleUpload}>
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPhoto(e.target.files[0])}
                />

                <button type="submit">
                    Upload Photo
                </button>
            </form>

            <p>{message}</p>
        </div>
    );
}

export default Profile;
