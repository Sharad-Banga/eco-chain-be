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
    
    try{
      const id = req.params.id;
      const product = await Product.findOne({ _id : id});
      console.log("xxxx",product)
      res.json({"product":product})
    }
    catch(e){
      return next(new HttpError(e.message,400))
    }

  },

  createProduct : async (req,res,next)=>{
    try
    {
        let imgArr = req.files.images;
        let {title , description , price }= req.body;
        let sellerId = req.sellerId;
        let uploadResult = null;
        let uploadArr = [];
        //! upload file to cloudinary
        for(let i=0 ; i<imgArr.length ; i++ ){
          const filePath = imgArr[i].path;
            uploadResult = await cloudinary.uploader
              .upload(filePath, {   
                    filename_override : filePath,
                    folder : title
                  }
              )
            uploadArr.push(uploadResult.secure_url);
            // console.log("uploadd ress", uploadResult.secure_url)
            // console.log("dlttt",i+1)
            fs.promises.unlink(filePath);
        }

        const product = Product.create({
          title,
          description,
          price,
          images :uploadArr,
          sellerId : req.userId
        })
        res.json({
              "message":"product created"  
        })
      }
      catch(e){
        console.log("errrrr",e)
        return next(new HttpError("cloudinary fails",500))
      }
    
  },


  getMyProducts : async (req,res,next)=>{

    try{
      const sellerId = req.userId;
      const myProducts = await Product.find({sellerId : sellerId});
      res.status(200).json({allMyProducts:myProducts})
    }
    catch(e){

      return next(new HttpError(e.message,400))
    }

  },

  updateProduct : async (req,res,next)=>{
    
    let productId = req.params.id;
    const {title , description ,price} = req.body;
    

  }


}