import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(`${process.env.MONGO_URI}/chat-app`)
        console.log("connected to database")

    } catch (error) {
        console.log("cannot connect to Databse")
        

    }
}