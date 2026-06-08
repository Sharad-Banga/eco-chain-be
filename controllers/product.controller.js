import { HttpError } from "http-error";
import Product from "../models/product.model.js"
import cloudinary from "../config/cloudinary.js";
import fs from "node:fs"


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
    try
    {

        let imgArr = req.files.images;

        let {title , description , price }= req.body;
        let sellerId = req.sellerId;

        let uploadResult = null;
        //! upload file to cloudinary
        for(let i=0 ; i<imgArr.length ; i++ ){
          console.log("adding ",i+1)
          const filePath = imgArr[i].path;

            uploadResult = await cloudinary.uploader
              .upload(filePath, {   
                    filename_override : filePath,
                    folder : title
                  }
              )
            
            console.log("uploadd ress", uploadResult.secure_url)
            
            console.log("dlttt",i+1)
            fs.promises.unlink(filePath);
        }

        
        res.json({
                
        })

      }
      catch(e){
        console.log("errrrr",e)
        return next(new HttpError("cloudinary fails",500))
      }
    
  }
}