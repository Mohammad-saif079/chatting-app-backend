import UserRoutes from "./routes/User.routes.js";
import MessageRoutes from "./routes/Message.routes.js"
import express from "express"
import cors from "cors"

const app = express()
app.use(cors())
app.use(express.urlencoded({extended:true}))
app.use(express.json())
// app.use(express.static("./public"))

app.use("/user",UserRoutes)
app.use("/msg",MessageRoutes)

export default app