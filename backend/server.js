const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.send("Backend is running");
});

app.post("/api/users/register", (req, res) => {
    console.log("Register data", req.body);

    res.json({
        message: "Registration successful",
        data: req.body
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});