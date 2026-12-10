
const express = require("express");
const router = express.Router();

const {
    getUsers,
    getUserById,
    updateuserprofile,
    uploadProfilePhoto
} = require("../controller/userController");

const {
    registerUser,
    loginUser
} = require("../controller/authController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");

// Register and Login
router.post("/register", registerUser);
router.post("/login", loginUser);

// User routes
router.get("/", getUsers);
router.get("/:id", authmiddleware, getUserById);

// Update user profile
router.patch(
    "/updateuser",
    authmiddleware,
    authorizedrole("admin"),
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
