import { HttpError } from "http-error";
import Product from "../models/product.model.js"


export const productController = {

  getAllProducts : async ( req , res,next)=>{
    
    try{
      let allprods = await Product.find();
      if(allprods.length != 0){
        return res.status(200).json({
          products: allprods
        })
      }
      else{
        return next(new HttpError("no productfound", 404))
      }
    }
    catch(e){
      return next(new HttpError("internal server error", 500))
    }
  },

  getProduct : async (req,res,next)=>{
    
  },

  createProduct : async (req,res,next)=>{
    
  }
}