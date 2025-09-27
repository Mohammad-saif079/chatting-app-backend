import express from "express"
import { createUser,authenticateUser } from "../controllers/User.controller.js"

const router = express.Router()

router.post("/createuser",createUser)
router.post("/authuser",authenticateUser)


export default router;