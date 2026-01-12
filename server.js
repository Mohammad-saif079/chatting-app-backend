import app from "./src/app.js"
import { connectDB } from "./src/config/db.js"
import dotenv from "dotenv"
import http from "http"

import { Server } from "socket.io"
import { signToken } from "./src/utils/signToken.js"
import User from "./src/models/User.model.js"
import Message from "./src/models/Message.model.js"

dotenv.config()

const server = http.createServer(app)
const PORT = process.env.PORT
connectDB()


const onlineUsers = {}

const io = new Server(server)

io.use(async (socket, next) => {
    const { token } = socket.handshake.auth;

    if (!token) {
        return next(new Error("Missing credentials"));
    }


    try {
        const data = await signToken(token)
        const userdata = await User.findOne({ _id: data })
        userdata.status = true;
        await userdata.save()
        socket.user = userdata;
        next();
    } catch (err) {
        next(new Error("Invalid token"));
    }
});


io.on("connection", async (socket) => {

    onlineUsers[socket.user.username] = socket.id;


    io.emit("userStatus", {
        type: "connect",
        username: socket.user.username
    })

    socket.on("SendMsg", async (data) => {
        const msgs = await Message.find({
            $or: [
                { sender_username: data.to.username, receiver_username: socket.user.username },
                { sender_username: socket.user.username, receiver_username: data.to.username }
            ]
        }).sort({ timestamp: 1 })
        if (msgs.length === 0) {
            // Fetch receiver
            const receiver = await User.findOne({ username: data.to.username });

            // Check if contact already exists
            const existing = receiver.contacts.find(
                c => String(c.userId) === String(socket.user._id)
            );

            // unread logic
            let newUnread = existing ? existing.unreadmessages + 1 : 1;

            // Remove old entry if exists
            await User.updateOne(
                { username: data.to.username },
                { $pull: { contacts: { userId: socket.user._id } } }
            );

            // Insert updated entry at top
            await User.updateOne(
                { username: data.to.username },
                {
                    $push: {
                        contacts: {
                            $each: [
                                {
                                    userId: socket.user._id,
                                    unreadmessages: newUnread
                                }
                            ],
                            $position: 0
                        }
                    }
                }
            );
            // Remove old entry
            await User.updateOne(
                { username: socket.user.username },
                { $pull: { contacts: { userId: data.to.userid } } }
            );

            // Insert at top
            await User.updateOne(
                { username: socket.user.username },
                {
                    $push: {
                        contacts: {
                            $each: [
                                {
                                    userId: data.to.userid,
                                    unreadmessages: 0
                                }
                            ],
                            $position: 0
                        }
                    }
                }
            );



        }
        else {
            // RECEIVER: Add or increment unreadmsg and move to top
            const receiver = await User.findOne({ username: data.to.username });

            let existing = receiver.contacts.find(
                c => String(c.userId) === String(socket.user._id)
            );

            // unread logic
            let newUnread = existing ? existing.unreadmessages + 1 : 1;

            // Step 1: remove existing contact if exists
            await User.updateOne(
                { username: data.to.username },
                { $pull: { contacts: { userId: socket.user._id } } }
            );

            // Step 2: insert updated contact at index 0
            await User.updateOne(
                { username: data.to.username },
                {
                    $push: {
                        contacts: {
                            $each: [
                                {
                                    userId: socket.user._id,
                                    unreadmessages: newUnread
                                }
                            ],
                            $position: 0
                        }
                    }
                }
            );
            await User.updateOne(
                { username: socket.user.username },
                { $pull: { contacts: { userId: data.to.userid } } }
            );

            await User.updateOne(
                { username: socket.user.username },
                {
                    $push: {
                        contacts: {
                            $each: [
                                {
                                    userId: data.to.userid,
                                    unreadmessages: 0
                                }
                            ],
                            $position: 0
                        }
                    }
                }
            );



        }

        const newmessage = await Message.create({
            sender_username: socket.user.username,
            receiver_username: data.to.username,
            sender_id: socket.user._id,
            receiver_id: data.to.userid,
            message: data.message,
            timestamp: data.timestamp
        })


        const receiving_user = await User.findOne({ username: data.to.username })



        const socketid = onlineUsers[data.to.username]
        io.to(socketid).emit("ReceiveMsg", {
            contacts: receiving_user.contacts,
            message: {
                sender_username: socket.user.username,
                receiver_username: data.to.username,
                sender_id: socket.user._id,
                receiver_id: data.to.userid,
                message: data.message,
                timestamp: data.timestamp
            }
        })
    })

    socket.on("typing", (data) => {
        console.log("typing event received",data.to)
        const socketid = onlineUsers[data.to]
        io.to(socketid).emit("typingResponse", {
            username: socket.user.username
        })
    })

    socket.on("stopTyping", (data) => {
        console.log("stop typing event received",data.to)
        const socketid = onlineUsers[data.to]
        io.to(socketid).emit("stopTypingResponse", {
            username: socket.user.username  
        })
    })

    socket.on("disconnect", async () => {
        io.emit("userStatus", {
            type: "disconnect",
            username: socket.user.username
        });

        delete onlineUsers[socket.user.username];

        // single DB operation (no findOne + save)
        await User.updateOne(
            { _id: socket.user._id },
            {
                $set: {
                    status: false,
                    lastSeen: new Date()
                }
            }
        );


    });
});



app.get("/", (req, res) => {
    res.send("BACKEND RUNNING")
})



server.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
})
