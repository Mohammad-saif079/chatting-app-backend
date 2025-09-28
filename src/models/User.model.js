import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    fullname: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true, unique: true },
    status: { type: Boolean, default: false },
    isLogged: {
        type: Boolean,
        default: false
    }
})

const User = mongoose.model("user", UserSchema)

export default User;