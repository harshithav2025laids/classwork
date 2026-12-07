
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv");

dotenv.config();
connectDB();

const authRouter = require("./routes/authRouter");
const userRoutes = require("./routes/userRoutes");

const errorhandlemiddleware = require("./middleware/errorhandlingmiddleware");
const limiter = require("./middleware/ratelimitmiddleware");

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json());
app.use(limiter);

app.use("/api/users", userRoutes);
app.use("/api/auth", authRouter);

app.use(errorhandlemiddleware);

app.listen(5001, () => {
    console.log("Server is running on port 5001");
});
