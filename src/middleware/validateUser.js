import { body, validationResult } from "express-validator";

import User from "../models/User.model.js";

const suggestUserNames = async (username) => {
  const suggestion = [];

  for (let i = 1; i <= 3; i++) {
    const newUserName = `${username}_${Math.floor(Math.random() * 1000)} `;

    const exists = await User.findOne({ username: newUserName });

    if (!exists) suggestion.push(newUserName);
  }

  return suggestion;
};

export const userValidationRules = [
  body("fullname")
    .notEmpty()
    .withMessage("Full Name is required")
    .isLength({ min: 3 })
    .withMessage("Full Name must At least 3 Characters"),
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username is required")
    .isLength({ min: 3 })
    .withMessage("Username must be atlest 3 characters")
  ,
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is Required")
    .isEmail()
    .withMessage("Invalid Email format")
    .custom(async (email) => {
      const existingEmail = await User.findOne({ email });
      if (existingEmail) {
        throw new Error("Email Already exists");
      }
    }),
  body("password")
    .notEmpty()
    .withMessage("Password is Required")
    .isLength({ min: 6 })
    .withMessage("Password must be 6 Characters")
 
];

// Middleware Handler

export const validateUserMiddleWare = async (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const message = errors.array().map((err) => err.msg);
    return res.status(200).json({ success: false, errors: message, errorcode: 0 });
  }

  // Check if username already exis
  const { username } = req.body;

  const existingUser = await User.findOne({ username });

  if (existingUser) {
    const suggestions = await suggestUserNames(username);
    return res
      .status(200)
      .json({
        success: false,
        message: "Username already exists",
        suggestions,
        errorcode: 456
      });
  }

  next();
};
