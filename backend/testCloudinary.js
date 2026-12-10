
const cloudinary = require("./config/cloudinary");

cloudinary.api.ping()
    .then((result) => {
        console.log("Cloudinary Connected Successfully!");
        console.log(result);
    })
    .catch((error) => {
        console.log("Cloudinary Error:", error.message);
    });
