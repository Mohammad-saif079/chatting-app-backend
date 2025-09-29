import { body, check, validationResulti } from "express-validator";

import User from "../src/models/User.model";

const suggestUserNames = async (username) =>{
      const suggestion = [];
   
      for(let i= 1; i<=3; i++){
        const newUserName = `${username}${Math.floor(Math.random() * 1000)} `;

        const exists = await User.findOne({username:newUserName});

        if(!exists) suggestion.push(newUserName);
      }

      return suggestion
};


export const userValidationRules = [
    check('fullname').notEmpty().withMessage("Full Name is required").isLength({min:3}).withMessage("Full Name must At least 3 Characters"),
    check('username').trim().notEmpty().withMessage("Username is required").isLength({min:3}).withMessage("Username must be atlest 3 characters").custom(async (username) =>{
        const existingUser = await User.findOne({username});
        if(existingUser){
            throw new Error("User Name Already Exist")
        }
        
    }),

    check('password').notEmpty()
]