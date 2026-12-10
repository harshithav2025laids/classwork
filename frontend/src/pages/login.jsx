
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Login() {
    const navigate = useNavigate();

    const [logindata, setLogindata] = useState({
        email: "",
        password: ""
    });

    function handlechange(e) {
        setLogindata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }

    const formsubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post(
                "/api/auth/login",
                logindata
            );

            console.log("Login response:", response.data);

            if (response.data.success === true) {

                const user = response.data.user;
                const token = response.data.token;

                if (!token) {
                    alert("Token not received from backend!");
                    return;
                }

                localStorage.setItem("token", token);
                localStorage.setItem(
                    "user",
                    JSON.stringify(user)
                );

                console.log(
                    "Saved Token:",
                    localStorage.getItem("token")
                );

                alert("Login Successfully");

                navigate("/dashboard", {
                    state: user
                });

            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.log(
                "Login Error:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                "Invalid credentials"
            );
        }
    };

    return (
        <div>
            <h2>Login</h2>

            <form onSubmit={formsubmit}>

                <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    name="email"
                    value={logindata.email}
                    onChange={handlechange}
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Enter your password"
                    required
                    name="password"
                    value={logindata.password}
                    onChange={handlechange}
                />

                <br /><br />

                <button type="submit">
                    Submit
                </button>

            </form>
        </div>
    );
}

export default Login;
