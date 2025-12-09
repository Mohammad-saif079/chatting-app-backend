import mongoose from "mongoose";
import Message from "./src/models/Message.model.js";

const messages = [
    {
        sender_username: "saif_00749",
        receiver_username: "saif7",
        sender_id: "68f11453d5448614f2b32e5a",
        receiver_id: "68f2245bbc42a5b7193a3598",
        message: "Yo bro, you online?",
        timestamp: new Date("2025-11-07T10:00:00Z")
    },
    {
        sender_username: "saif7",
        receiver_username: "saif_00749",
        sender_id: "68f2245bbc42a5b7193a3598",
        receiver_id: "68f11453d5448614f2b32e5a",
        message: "Yeah, just got in 😎 what’s up?",
        timestamp: new Date("2025-11-07T10:01:30Z")
    },
    {
        sender_username: "saif_00749",
        receiver_username: "saif7",
        sender_id: "68f11453d5448614f2b32e5a",
        receiver_id: "68f2245bbc42a5b7193a3598",
        message: "Was testing message persistence, it’s finally working 🔥",
        timestamp: new Date("2025-11-07T10:03:00Z")
    },
    {
        sender_username: "saif7",
        receiver_username: "saif_00749",
        sender_id: "68f2245bbc42a5b7193a3598",
        receiver_id: "68f11453d5448614f2b32e5a",
        message: "No way fr? Lemme test from my end 👀",
        timestamp: new Date("2025-11-07T10:04:10Z")
    },
    {
        sender_username: "simmo",
        receiver_username: "saif_00749",
        sender_id: "68f5cef1f32f1a7a17c6b76b",
        receiver_id: "68f11453d5448614f2b32e5a",
        message: "Hey Saif, the UI for chat looks dope now!",
        timestamp: new Date("2025-11-07T11:15:00Z")
    },
    {
        sender_username: "saif_00749",
        receiver_username: "simmo",
        sender_id: "68f11453d5448614f2b32e5a",
        receiver_id: "68f5cef1f32f1a7a17c6b76b",
        message: "Ayy thanks 😄 added a gradient touch and fixed scroll too!",
        timestamp: new Date("2025-11-07T11:16:45Z")
    },
    {
        sender_username: "elle",
        receiver_username: "saif_00749",
        sender_id: "6907a4ddceff84fd6cf13a41",
        receiver_id: "68f11453d5448614f2b32e5a",
        message: "Saif, are we doing the dark mode rollout tonight?",
        timestamp: new Date("2025-11-07T12:20:00Z")
    },
    {
        sender_username: "saif_00749",
        receiver_username: "elle",
        sender_id: "68f11453d5448614f2b32e5a",
        receiver_id: "6907a4ddceff84fd6cf13a41",
        message: "Yeah, after I push the socket event refactor 🔧",
        timestamp: new Date("2025-11-07T12:22:10Z")
    },
    {
        sender_username: "coder",
        receiver_username: "saif_00749",
        sender_id: "68f4b8f1fe48a44816bdba86",
        receiver_id: "68f11453d5448614f2b32e5a",
        message: "Bro the backend endpoint for messages is throwing 500 😭",
        timestamp: new Date("2025-11-07T13:10:00Z")
    },
    {
        sender_username: "saif_00749",
        receiver_username: "coder",
        sender_id: "68f11453d5448614f2b32e5a",
        receiver_id: "68f4b8f1fe48a44816bdba86",
        message: "Check your payload, I just fixed that in the last commit ✅",
        timestamp: new Date("2025-11-07T13:12:30Z")
    },
    {
        sender_username: "coder",
        receiver_username: "saif_00749",
        sender_id: "68f4b8f1fe48a44816bdba86",
        receiver_id: "68f11453d5448614f2b32e5a",
        message: "Aight it works now! Bro we’re killing it 🔥🔥",
        timestamp: new Date("2025-11-07T13:13:00Z")
    },
    {
        sender_username: "saif_00749",
        receiver_username: "fflove",
        sender_id: "68f11453d5448614f2b32e5a",
        receiver_id: "68f5eeb4f32f1a7a17c6b7d1",
        message: "Yo, your name’s literally 'free fire' 😂 that’s wild.",
        timestamp: new Date("2025-11-07T15:00:00Z")
    },
    {
        sender_username: "fflove",
        receiver_username: "saif_00749",
        sender_id: "68f5eeb4f32f1a7a17c6b7d1",
        receiver_id: "68f11453d5448614f2b32e5a",
        message: "Haha yeah bro I main that game 🎮🔥",
        timestamp: new Date("2025-11-07T15:01:20Z")
    },
    {
        sender_username: "saif_00749",
        receiver_username: "pubg",
        sender_id: "68f11453d5448614f2b32e5a",
        receiver_id: "68f5f1b7f32f1a7a17c6b7e2",
        message: "So we got Free Fire and PUBG users in one chat app 😭 balance!",
        timestamp: new Date("2025-11-07T15:10:00Z")
    },
    {
        sender_username: "pubg",
        receiver_username: "saif_00749",
        sender_id: "68f5f1b7f32f1a7a17c6b7e2",
        receiver_id: "68f11453d5448614f2b32e5a",
        message: "We gaming different but vibing same 💪",
        timestamp: new Date("2025-11-07T15:11:30Z")
    }
];


mongoose.connect("mongodb+srv://saifullahmohammad512008:Saif%4000749@saifudb.zlxh9sp.mongodb.net/chat-app")
    .then(async () => {
        await Message.insertMany(messages);
        console.log("✅ Dummy chat data added successfully!");
        process.exit();
    })
    .catch(err => console.error("❌ Error:", err));
