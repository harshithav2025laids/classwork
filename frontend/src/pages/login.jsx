import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Login() {
  const location = useLocation();

  const [logindata, setLogindata] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  function handlechange(e) {
    e.preventDefault();

    setLogindata({
      ...logindata,
      [e.target.name]: e.target.value
    });
  }

  const formsubmit = (e) => {
    e.preventDefault();

    const registerdata = location.state;

    console.log("Login data", logindata);
    console.log("Register data", registerdata);

    if (
      registerdata &&
      logindata.username === registerdata.name &&
      logindata.password === registerdata.password
    ) {
      console.log("if success");

      navigate("/dashboard", {
        state: logindata
      });
    } else {
      console.log("Invalid credentials");
    }
  };

  return (
    <>
      <form onSubmit={formsubmit}>
        <input
          type="text"
          placeholder="Enter your username"
          required
          name="username"
          onChange={handlechange}
        />

        <input
          type="password"
          placeholder="Enter your password"
          required
          name="password"
          onChange={handlechange}
        />

        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default Login;