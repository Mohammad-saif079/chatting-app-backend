import {
  authenticateUser,
  createUser,
  logoutuser,
  isvaliduser,
  getAlladmins,
  searchuser,
  clearUnread,
  updateuserprofile,
} from "../controllers/User.controller.js";
import {
  userValidationRules,
  validateUserMiddleWare,
} from "../middleware/validateUser.js";

import upload from "../middleware/MulterMiddleware.js"

import express from "express";
import { isAuthenticated } from "../middleware/AuthMiddleware.js";

const router = express.Router();

router.post(
  "/createuser",
  userValidationRules,
  validateUserMiddleWare,
  createUser
);

router.post("/authuser", authenticateUser);
router.post("/logout", logoutuser);
router.post("/valid",isAuthenticated, isvaliduser)
router.post("/alladmins", isAuthenticated, getAlladmins)
router.post("/searchuser",isAuthenticated, searchuser)
router.post("/clearunread",isAuthenticated, clearUnread)

router.post("/updateprofile", upload.single("profilePic"), updateuserprofile);

export default router;
