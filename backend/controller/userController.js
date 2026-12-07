
const User = require("../models/user");

const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            message: "data fetched",
            data: users
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Data fetching failed"
        });
    }
};

const getUserById = async (req, res) => {
    try {
        const userdata = await User.findById(req.params.id).select("-password");

        if (!userdata) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User data fetched Successfully",
            data: userdata
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateuserprofile = async(req,res,next) => {
    try{
        const {id,name,email,age} = req.body;

        const update = {}

        if(id===undefined){
            return res.status(400).json({
                success: false,
                message: "need id to update"
            })
        }
        if(name!==undefined) update.name=name;
        if(email!==undefined) update.email=email;
        if(age!==undefined) update.age=age;

        if(Object.keys(update).length==0){
            return res.status(400).json({
                success:false,
                message:"No valid fileds provided for update || no new data to update"
            })
        }

        const updateuser = await User.findByIdAndUpdate(
            req.user.id,
            update,
            {
                new: true,
                runValidators: true,
            }
        ).select("-password")
        if(!updateuser){
            return res.status(404).json({
                success: false,
                message: "no user id found"
            })
        }
        res.status(200).json({
            success: true,
            message: "data updated",
            data: updateuser
        })
    }catch(error){
        next(error)
    }
}
module.exports = {
    getUsers,
    getUserById,updateuserprofile
};
