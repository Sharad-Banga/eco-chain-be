import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { conf } from "../config/config.js";
import { HttpError } from "http-error";



export const authMiddleware =async (req,res,next)=>{

  try{
    const token = req.headers.token;
    let decoded = await jwt.verify(token , conf.JWT_SECRET);

    req.userId = decoded.id;
    next();
  }catch(e){

    next(new HttpError("not logged in ",400));
  }
  
}