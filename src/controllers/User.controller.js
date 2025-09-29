import { ExpressValidator } from "express-validator";
import User from "../models/User.model.js"
import bcrypt from "bcrypt"
import { generateToken } from "../utils/genToken.js"
import mongoose from "mongoose";

//This route is used to create a user or add a user in the database

export const createUser = async (req, res) => {
    try {

        const { fullname, username, password } = req.body

        if (fullname.trim() == "" || username.trim() == "" || password.trim() == "") {
            return res.status(200).json({
                sucess: false,
                message: "fucking data"
            })
        }

        const data = await User.findOne({ username })

        if (data) {
            return res.status(200).json({
                sucess: false,
                message: "user already exists"
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashedpassword = await bcrypt.hash(password, salt)

        const user = await User.create({
            fullname, username, password: hashedpassword, isLogged: true
        })
        const token = await generateToken(user._id)
        return res.status(200).json({
            sucess: true,
            message: "user sucessfully created",
            token
        })
    }
    catch (err) {
        return res.status(200).json({
            sucess: false,
            message: "server error"
        })
    }


}

//This route is used to authenticate a user or helps to login thier account 

export const authenticateUser = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username })

        if (!user) {
            return res.status(200).json({
                sucess: false,
                message: "user not found"
            })
        }
        if (user.isLogged) {
            return res.status(200).json({
                sucess: false,
                message: "Account already logged in another device"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(200).json({
                sucess: false,
                message: "invalid credentials"
            })
        }
        user.isLogged = true
        user.save()
        const token = await generateToken(user._id)
        return res.status(200).json({
            sucess: true,
            message: "user authenticated",
            token,
            user_id: user._id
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
                { username }
            ]
        });

        if (!user) {
            return res.json({
                sucess: false,
                message: "user not found"
            })
        }
        user.isLogged = false
        user.save()
        return res.json({
            sucess: true,
            message: "user logout sucessfull"
        })
    }
    catch(err){
        return res.status(200).json({
            sucess:false,
            message:"server error"
        })
    }

}