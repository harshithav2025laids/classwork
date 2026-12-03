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

            console.log("Login response", response.data);

            if (response.data.success === true) {
                alert("Login Successfully");

                navigate("/dashboard", {
                    state: response.data.ldata
                });
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.log(error.response?.data);

            alert(
                error.response?.data?.message ||
                "Invalid credentials"
            );
        }
    };

    return (
        <>
            <form onSubmit={formsubmit}>

                <input
                    type="email"
                    placeholder="Enter your email"
                    required
                    name="email"
                    value={logindata.email}
                    onChange={handlechange}
                />

                <input
                    type="password"
                    placeholder="Enter your password"
                    required
                    name="password"
                    value={logindata.password}
                    onChange={handlechange}
                />

                <button type="submit">
                    Submit
                </button>

            </form>
        </>
    );
}

export default Login;
