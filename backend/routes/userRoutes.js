
const express = require("express");
const router = express.Router();

const {
    getUsers,
    getUserById,
    updateuserprofile
} = require("../controller/userController");

const {
    registerUser,
    loginUser
} = require("../controller/authController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/", getUsers);
router.get("/:id", getUserById);

router.patch(
    "/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);

module.exports = router;
