import User from "../models/User.model.js"
import bcrypt from "bcrypt"
import { generateToken } from "../utils/genToken.js"
import { signToken } from "../utils/signToken.js";
import mongoose from "mongoose";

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
            user: user.select("-password")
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
        console.log(req.body)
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
            user: user.select("-password")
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
        return res.json({
            sucess: true,
            data,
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

export const getAllusers = async (req, res) => {
    try {
        const users = await User.find({})
        res.json({
            sucess:true,
            message:"GET all users sucess",
            users
        })

    }
    catch(err){
        return res.json({
            sucess:false,
            message:"server error"
        })
    }
}


export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");
        return res.json({
            success: true,
            users
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
};