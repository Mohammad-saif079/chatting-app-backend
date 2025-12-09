import jwt from "jsonwebtoken"
import User from "../models/User.model.js"

export const signToken = async (Token) => {
   let data = ""
   jwt.verify(Token, process.env.SECRET, (err, decoded) => {
      if (err) return false
      data = decoded
   });
   const user = await User.findOne({_id:data.userID})
   if (!user) {
      return false
   }

   return user._id
}