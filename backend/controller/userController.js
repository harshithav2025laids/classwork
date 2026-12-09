
const express = require("express");
const router = express.Router();

const {
    getusers,
    getuserbyId,
    updateuserprofile,
    uploadProfilePhoto,
    getProfilePhoto
} = require("../controller/userController");

const {
    registerUser,
    loginUser
} = require("../controller/authController");

const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole = require("../middleware/rolemiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/", getusers);
router.get("/:id", authmiddleware, getuserbyId);

router.patch(
    "/updateuser",
    authmiddleware,
    authorizedrole("admin"),
    updateuserprofile
);

module.exports = router;
