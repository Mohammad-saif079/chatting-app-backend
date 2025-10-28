import {
  authenticateUser,
  createUser,
  logoutuser,
  isvaliduser,
  getAllusers
} from "../controllers/User.controller.js";
import {
  userValidationRules,
  validateUserMiddleWare,
} from "../middleware/validateUser.js";

import express from "express";

const router = express.Router();

router.post(
  "/createuser",
  userValidationRules,
  validateUserMiddleWare,
  createUser
);

router.post("/authuser", authenticateUser);
router.post("/logout", logoutuser);
router.post("/valid",isvaliduser);
router.post("/allusers",getAllusers)

export default router;
