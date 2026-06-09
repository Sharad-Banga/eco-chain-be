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

    try{
    
        let productId = req.params.id;
        console.log("ssss",req.body)
        let {title , description ,price , deleteArr} = req.body;
        //! send cloud link of images in delteArr to delete
        if (deleteArr) {
            deleteArr =
              typeof deleteArr === "string"
                ? JSON.parse(deleteArr)
                : deleteArr;
          }

        let product = await Product.findById(productId);

        if (!product) {
          return next(new HttpError("Product not found", 404));
        }
        
        if(deleteArr.length>0){

          for(let i=0;i<deleteArr.length ;i++){
            let imageToDelete = deleteArr[i];
            const publicId = imageToDelete
              .split("/")
              .slice(-1)[0]
              .split(".")[0];

              console.log("public iffff" , publicId)
            
            //! deleting these images from cloudinary
            await cloudinary.uploader.destroy(publicId);

            //! deleting these images from database
            product.images = product.images.filter(
              (img) => img !== imageToDelete
            );
          }
        }
        // console.log("aaaaaaaaaaaa",JSON.parse(req.files.images));
        

        if(req.files.images!=undefined){
          console.log("bbbbbbbbbbbb")
          let newImgArr = req.files.images;
          
          for(let j=0;j<newImgArr.length ;j++){
          console.log("cccccccccccc")

              //! uploading each new pic to cloudinary
              const uploaded = await cloudinary.uploader.upload(
                newImgArr[j].path,
                {
                  folder: title,
                }
              );

              //! pushing each newimage link to 
              product.images.push(uploaded.secure_url);

              console.log("newimg" , j ," to delete path -> ",newImgArr[j].path)
              fs.promises.unlink(newImgArr[j].path);
          }

          
    
        }

        await product.save();

          res.status(200).json({
            message: "Product updated",
            product,
          });

      }catch(e){

        return next(new HttpError(e.message, 500));
      }
    

  }


}