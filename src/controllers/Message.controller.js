import Message from "../models/Message.model.js"

export const getmessages = async (req, res) => {

    const { userone, usertwo } = req.body
    const msgs = await Message.find({
        $or: [
            { sender_username: userone, receiver_username: usertwo },
            { sender_username: usertwo, receiver_username: userone }
        ]
    }).sort({ timestamp: 1 })
    return res.json(
        msgs
    )
}