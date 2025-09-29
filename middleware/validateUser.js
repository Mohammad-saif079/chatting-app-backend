import { body, check, validationResult } from "express-validator";

import User from "../src/models/User.model.js";

const suggestUserNames = async (username) => {
  const suggestion = [];

  for (let i = 1; i <= 3; i++) {
    const newUserName = `${username}${Math.floor(Math.random() * 1000)} `;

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
    .custom(async (username) => {
      const existingUser = await User.findOne({ username });
      if (existingUser) {
        throw new Error("User Name Already Exist");
      }
    }),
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
    .matches(/[0-9]/)
    .withMessage("Password Must contain at lesat one number")
    .matches(/[A-Za-z]/)
    .withMessage("Password must contain at least one letter"),
  body("confirmpassword")
    .notEmpty()
    .withMessage("Confirm Password is required")
    .custom((value, { req }) => {
         const confirm = value || req.body.ConfirmPassword;
      if (confirm !== req.body.password) {
        throw new Error("Password not match");
      }
      return true;
    }),
  body("bio")
    .optional()
    .isLength({ max: 160 })
    .withMessage("Bio cannot exceed 160 characters"),

  body("profilePic")
    .optional()
    .isURL()
    .withMessage("Profile picture must be a valid URL"),
];


// Middleware Handler


export const validateUserMiddleWare =async (req,res,next)=>{
    const errors = validationResult(req);

    if(!errors.isEmpty()){

        const message = errors.array().map(err=>err.msg)
        return res.status(400).json({success:false,erros:message})
    }

    // Check if username already exis
    const {username} = req.body;

    const existingUser = await User.findOne({username});

    if(existingUser){
        const suggestions = await suggestUserNames(username);
        return res.status(400).json({success:false,message:"Username already exists", suggestions})
    }


    next()
 }