import { HttpError } from "http-error";
import User from "../models/user.model.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { conf } from "../config/config.js";

export const authController = {

  postUser : async (req,res,next)=> {

    const {name , email,password , role } = req.body;
    try{

      
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return next(new HttpError("User already exists",409))
      }
      const hashedPassword = await bcrypt.hash(password , 9);
      const user = await User.create({
        name,
        email,
        password : hashedPassword,
        role 
      })
      console.log("aaa",conf.JWT_SECRET)
      const token = jwt.sign({id : user._id},conf.JWT_SECRET);
      res.status(201).json({
          message : "USER CREATED",
          token : token
      })
    }
    catch(e){
      return next(new HttpError(e.message,400))
    }

  },
}