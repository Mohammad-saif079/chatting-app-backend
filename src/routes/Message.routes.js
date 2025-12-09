import { getmessages } from "../controllers/Message.controller.js";
import express from "express"

const router = express.Router()

router.post("/getmessages",getmessages)



export default router;