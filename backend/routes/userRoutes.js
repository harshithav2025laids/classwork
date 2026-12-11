
const express = require("express");
const router = express.Router();

const {
    getUsers,
    getUserById,
    getMyProfile,
    updateuserprofile,
    uploadProfilePhoto
} = require("../controller/userController");

const {
    registerUser,
    loginUser
} = require("../controller/authController");

const authmiddleware = require("../middleware/authmiddleware");
const upload = require("../middleware/uploadmiddleware");

// Register and Login
router.post("/register", registerUser);
router.post("/login", loginUser);

// Get all users
router.get("/", authmiddleware, getUsers);

// Get my profile
router.get("/profile", authmiddleware, getMyProfile);

// Get user by ID
router.get("/:id", authmiddleware, getUserById);

// Update my profile
router.patch(
    "/updateuser",
    authmiddleware,
    updateuserprofile
);

// Upload profile photo
router.post(
    "/upload-photo",
    authmiddleware,
    upload.single("photo"),
    uploadProfilePhoto
);

module.exports = router;
