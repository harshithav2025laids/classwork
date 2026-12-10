
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB connected successfully");

    } catch (error) {
        console.log("MongoDB Connection Error:", error.message);
        throw error;
    }
};

module.exports = connectDB;
