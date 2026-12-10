
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const authmiddleware = async (req, res, next) => {
    try {
        const authheader = req.headers.authorization;

        if (!authheader || !authheader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied, Token required"
            });
        }

        const token = authheader.split(" ")[1];

        if (!process.env.JWT_SECRET) {
            console.log("JWT_SECRET is missing in .env");

            return res.status(500).json({
                success: false,
                message: "JWT configuration missing"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        console.log("Decoded Token:", decoded);

        const user = await User.findById(decoded.id)
            .select("_id role");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User account not found"
            });
        }

        req.user = {
            id: user._id,
            role: user.role
        };

        next();

    } catch (error) {
        console.log("Authentication Error:", error);

        return res.status(401).json({
            success: false,
            message: "Authentication failed"
        });
    }
};

module.exports = authmiddleware;
