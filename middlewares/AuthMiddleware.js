import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { conf } from "../config/config.js";
import { HttpError } from "http-error";
import User from "../models/user.model.js";



export const sellerAuthMiddleware =async (req,res,next)=>{

  try{
    const token = req.headers.token;
    let decoded = await jwt.verify(token , conf.JWT_SECRET);

    let user = await User.findOne({_id:decoded.id});

    if(user.role!="seller"){
      return next(new HttpError("YOU ARE NOT A SELLER", 400))
    }

    req.userId = decoded.id;
    next();
  }catch(e){

    next(new HttpError("not logged in ",400));
  }
  
}

export const userAuthMiddleware =async (req,res,next)=>{

  try{
    const token = req.headers.token;
    let decoded = await jwt.verify(token , conf.JWT_SECRET);

    let user = await User.findOne({_id:decoded.id});

    if(user.role!="user"){
      return next(new HttpError("YOU ARE NOT A USER", 400))
    }

    req.userId = decoded.id;
    next();
  }catch(e){

    next(new HttpError("not logged in ",400));
  }
  
}