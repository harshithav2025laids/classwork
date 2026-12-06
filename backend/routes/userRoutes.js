
const express = require("express");
const router = express.Router();

const {
    getUsers,
    getUserById
} = require("../controller/userController");

const {
    registerUser,
    loginUser
} = require("../controller/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/", getUsers);
router.get("/:id", getUserById);

module.exports = router;
