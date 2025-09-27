import app from "./src/app.js"
import { connectDB } from "./src/config/db.js"
import dotenv from "dotenv"
import http from "http"

// import { Server } from "socket.io"

dotenv.config()

const server = http.createServer(app)
const PORT = process.env.PORT

// const io = new Server(server)

// io.on("connection", (socket) => {
//     console.log("A user connected:", socket.id);

//     // Listen for messages
//     socket.on("chat message", (msg) => {
//         console.log("Message:", msg);
//         // Send message to all connected clients
//         io.emit("chat message", msg);
//     });

//     socket.on("disconnect", () => {
//         console.log("User disconnected:", socket.id);
//     });
// });

//connecting to database

app.get("/", (req,res)=>{
    res.send("Hello World")
})

// connectDB()

server.listen(PORT || 8000, () => {
    console.log(`srever running on port ${PORT || 8000}`)
})
