import express from "express"
import { createUser,authenticateUser,logoutuser } from "../controllers/User.controller.js"

const router = express.Router()

router.post("/createuser",createUser)
router.post("/authuser",authenticateUser)
router.post("/logout",logoutuser)

export default router;