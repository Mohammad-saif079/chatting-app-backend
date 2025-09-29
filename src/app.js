import UserRoutes from "./routes/User.routes.js";
import express from "express"

const app = express()

app.use(express.urlencoded({extended:true}))
app.use(express.json())
// app.use(express.static("./public"))

app.use("/user",UserRoutes)

export default app