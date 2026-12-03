const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();
const authruotes = require("./routes/authRouter")
app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.send("Backend is running");
});

app.use("/api/auth", authruotes )

app.listen(5000, () => {
    console.log("Server running on port 5000");
});