import User from "../models/User.model.js"
import bcrypt from "bcrypt"
import { generateToken } from "../utils/genToken.js"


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
            fullname, username, password: hashedpassword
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


export const authenticateUser = async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username })

    if (!user) {
        return res.status(200).json({
            sucess: false,
            message: "invalid credentials"
        })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
        return res.status(200).json({
            sucess: false,
            message: "invalid credentials"
        })
    }

    const token = await generateToken(user._id)
    return res.status(200).json({
        sucess: true,
        message: "user authenticated",
        token
    })  
}