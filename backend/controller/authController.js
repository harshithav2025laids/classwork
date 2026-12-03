
const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        const existinguser = await User.findOne({ email });

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "Email already exist",
                data: email
            });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const data = new User({
            name,
            email,
            password: hashedpassword,
            age
        });

        await data.save();

        return res.status(200).json({
            success: true,
            message: "Data stored successfully"
        });

    } catch (error) {

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Email already existed"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        console.log("Login email:", email);

        const user = await User.findOne({ email });

        console.log("User found:", user ? "Yes" : "No");

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }

        const validpassword = await bcrypt.compare(
            password,
            user.password
        );

        console.log("Password matched:", validpassword);

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Password not matched"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role || "user"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login Successfully",
            token: token,
            ldata: {
                name: user.name,
                email: user.email,
                id: user._id,
                age: user.age
            }
        });

    } catch (error) {
        console.log("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};


module.exports = {
    registerUser,
    loginUser
};
