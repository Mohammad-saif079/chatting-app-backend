import mongoose from "mongoose";

const MessageSchema = new mongoose.Schema({
    sender_username:{type:String,required:true},
    receiver_username:{type:String,required:true},
    sender_id: {
        type: mongoose.Schema.Types.ObjectId
    },
    receiver_id: {
        type: mongoose.Schema.Types.ObjectId
    },
    message:{
        type:String,
        required:true
    },
    timestamp:{
        type:Date,
        required:true,
        default:Date.now

    }
})

const Message = mongoose.model("Message",MessageSchema)
export default Message 