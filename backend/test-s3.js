
require("dotenv").config();

const {
    PutObjectCommand,
    DeleteObjectCommand
} = require("@aws-sdk/client-s3");

const s3 = require("./config/s3");

const testConnection = async () => {
    const key = "connection-test.txt";
    const bucketName = process.env.AWS_S3_BUCKET_NAME;

    if (!bucketName) {
        console.log("AWS S3 bucket name is missing in .env");
        return;
    }

    try {
        await s3.send(
            new PutObjectCommand({
                Bucket: bucketName,
                Key: key,
                Body: "AWS S3 connection successful"
            })
        );

        console.log("S3 connection successful!");

        await s3.send(
            new DeleteObjectCommand({
                Bucket: bucketName,
                Key: key
            })
        );

        console.log("Test file deleted successfully!");

    } catch (error) {
        console.error("S3 connection failed:", error.message);
    }
};

testConnection();
