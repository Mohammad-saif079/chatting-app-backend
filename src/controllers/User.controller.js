import User from "../models/User.model.js"
import bcrypt from "bcrypt"
import { generateToken } from "../utils/genToken.js"
import { signToken } from "../utils/signToken.js";
import uploadLocalFileToCloudinary from "../utils/uploadProfile.js";
import mongoose from "mongoose";
import fs from "fs"

export const createUser = async (req, res) => {
    try {

        const { fullname, username, password, email } = req.body



        const salt = await bcrypt.genSalt(10)
        const hashedpassword = await bcrypt.hash(password, salt)



        const user = await User.create({
            fullname, username, email, password: hashedpassword, isLogged: true
        })
        const token = await generateToken(user._id);

        return res.status(201).json({
            success: true,
            message: "user sucessfully created",
            token,
            user
        });
    }
    catch (err) {
        return res.status(500).json({
            sucess: false,
            message: "server error"
        })
    }

}


export const authenticateUser = async (req, res) => {
    try {

        const { username, password } = req.body;
        const user = await User.findOne({
            $or: [
                { email: username },
                { username }
            ]
        });


        if (!user) {
            return res.status(200).json({
                sucess: false,
                message: "Invalid Username or Password"
            })
        }


        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(200).json({
                sucess: false,
                message: "Invalid Username or Password"
            })
        }
        if (user.isLogged) {
            return res.status(200).json({
                sucess: false,
                message: "Account already logged in another device"
            })
        }
        user.isLogged = true
        await user.save()
        const token = await generateToken(user._id)
        return res.status(200).json({
            sucess: true,
            message: "user authenticated",
            token,
            user
        })
    }
    catch (err) {
        return res.status(200).json({
            sucess: false,
            message: "server issue"
        })
    }
}

//This route logouts the user by changing isLogged key to false

export const logoutuser = async (req, res) => {
    try {
        const { _id, username } = req.body

        const user = await User.findOne({
            $or: [
                { _id: mongoose.Types.ObjectId.isValid(_id) ? _id : null },
                { username },
                { email: username }
            ]
        });

        if (!user) {
            return res.json({
                sucess: false,
                message: "user not found"
            })
        }
        user.isLogged = false
        await user.save() //error fix
        return res.json({
            sucess: true,
            message: "user logout sucessfull"
        })
    }
    catch (err) {
        return res.status(200).json({
            sucess: false,
            message: "server error"
        })
    }

}

export const isvaliduser = async (req, res) => {
    try {
        const { token } = req.body
        const data = await signToken(token)

        if (!data) {
            return res.json({
                sucess: false,
                message: "Not a Valid token"
            })
        }
        const user = await User.findOne({ _id: data }).select("-password");

        return res.json({
            sucess: true,
            data: user,
            message: "User token OK"

        })

    }
    catch (err) {
        return res.json({
            sucess: false,
            message: "Server Error"
        })
    }
}



export const getAlladmins = async (req, res) => {
    try {

        const { contacts } = req.body;

        if (!contacts || contacts.length === 0) {
            const users = await User.find({ isAdmin: true }).select("-password");
            return res.json({
                success: true,
                users
            });
        }

        const userIds = contacts.map(c => c.userId);

        const users = await User.find({ _id: { $in: userIds } }).select("-password");

        // FIX: Maintain order based on contacts array
        const finalUsers = userIds.map(id => {
            const user = users.find(u => String(u._id) === String(id));
            const match = contacts.find(c => String(c.userId) === String(id));

            return {
                ...user.toObject(),
                unreadmessages: match ? match.unreadmessages : 0
            };
        });

        return res.json({
            success: true,
            users: finalUsers
        });

    } catch (error) {
   
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};



// Route for user searching 

export const searchuser = async (req, res) => {

    try {
        const { username } = req.body;

        if (!username) {
            return res.status(400).json({ message: "Username query is required" });
        }

        // Case-insensitive regex search
        const users = await User.find({
            username: { $regex: username, $options: "i" },
        }).select("-password").limit(10).sort({ username: 1 });

        res.status(200).json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export const clearUnread = async (req, res) => {
    try {


        const { userone, usertwo } = req.body;

        const result = await User.updateOne(
            {
                username: userone,
                "contacts.userId": usertwo
            },
            {
                $set: { "contacts.$.unreadmessages": 0 }
            }
        );

        const mainuser = await User.findOne({ username: userone })


        return res.json({
            success: true,
            message: "Unread messages cleared",
            contacts: mainuser.contacts
        });

    } catch (error) {
   
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};

export const updateuserprofile = async (req, res) => {

    try {
     
        const { userid, updatefullname, updatebio,removepfp } = req.body;
        const updateData = {};

        if (updatefullname && updatefullname.trim() !== "") {
            updateData.fullname = updatefullname;
        }
        if (updatebio && updatebio.trim() !== "") {
            updateData.bio = updatebio;
        }
        if (removepfp && removepfp === "true") {
            updateData.profilePic = "default";
        }

        if (req.file) {
            const profilepath = req.file ? req.file.path : null;
            const { url } = await uploadLocalFileToCloudinary(
                profilepath,
                "ChatAppProfiles"
            );

            updateData.profilePic = url;
            // Optionally, delete the local file after upload
            fs.unlinkSync(profilepath);
        }

        const user = await User.findByIdAndUpdate(
            userid,
            { $set: updateData },
            { new: true }
        ).select("-password");

  


        return res.json({
            sucess : true,
            user,
            mesage: "updation sucessfull"
        })

    } catch (error) {
        console.error("Error updating profile:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}