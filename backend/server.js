
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRouter");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskroutes");
const projectRoutes = require("./routes/projectRoutes");

const errormiddleware = require("./middleware/errorhandlingmiddleware");
const limiter = require("./middleware/ratelimitmiddleware");

const app = express();

// Database connection
connectDB();

// Allowed frontend origins
const allowedorigins = [
    "http://localhost:5173",
    "https://classwork-a1qi.vercel.app"
];

const corsOptions = {
    origin: function (origin, callback) {
        if (!origin || allowedorigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

app.use(limiter);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/projects", projectRoutes);

// Error middleware
app.use(errormiddleware);

// Server
app.listen(5001, () => {
    console.log("Server is running on port 5001");
});
