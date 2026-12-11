
const User = require("../models/user");
const cloudinary = require("../config/cloudinary");

// Get all users
const getUsers = async (req, res, next) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            users
        });
    } catch (error) {
        next(error);
    }
};

// Get user by ID
const getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        next(error);
    }
};

// Get logged-in user profile
const getMyProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        next(error);
    }
};

// Update user profile
const updateuserprofile = async (req, res, next) => {
    try {
        const { name, email, age } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user.id,
            { name, email, age },
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user
        });
    } catch (error) {
        next(error);
    }
};

// Upload profile photo
const uploadProfilePhoto = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select an image"
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const uploadResult = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: "profile_photos",
                    resource_type: "image"
                },
                (error, result) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            );

            stream.end(req.file.buffer);
        });

        if (user.profilePhotoKey) {
            await cloudinary.uploader.destroy(user.profilePhotoKey);
        }

        user.profilePhotoKey = uploadResult.public_id;
        user.profilePhotoUrl = uploadResult.secure_url;

        await user.save();

        res.status(200).json({
            success: true,
            message: "Profile photo uploaded successfully",
            photoUrl: uploadResult.secure_url,
            profilePhotoKey: uploadResult.public_id
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    getUsers,
    getUserById,
    getMyProfile,
    updateuserprofile,
    uploadProfilePhoto
};
