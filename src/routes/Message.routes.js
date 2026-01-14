import { getmessages } from "../controllers/Message.controller.js";
import express from "express"
import { isAuthenticated } from "../middleware/AuthMiddleware.js";

const router = express.Router()

router.post("/getmessages",isAuthenticated,getmessages)



export default router;