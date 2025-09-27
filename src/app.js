import express from "express"
import UserRoutes from "./routes/User.routes.js";
const app = express()

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(express.static("./public"))

app.use("/user",UserRoutes)

export default app