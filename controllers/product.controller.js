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
        let {title , description , price  , stock }= req.body;
        let  sellerId = req.userId;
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
            uploadArr.push({url:uploadResult.secure_url, public_id:uploadResult.public_id});

            // console.log("uploadd ress", uploadResult.secure_url)
            // console.log("dlttt",i+1)

            await fs.promises.unlink(filePath);
        }

        console.log("azazzaz", uploadArr)

        const product = await Product.create({
          title,
          description,
          price,
          stock,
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
        let {title , description ,price , deleteArr , stock} = req.body;

        //! send cloud link of images in delteArr to delete
        if (deleteArr) {
            deleteArr =
              typeof deleteArr === "string"
                ? JSON.parse(deleteArr)
                : deleteArr;
          }

        let product = await Product.findOne({_id:productId,sellerId:req.userId});
        
        if (!product) {
          return next(new HttpError("Product not found", 404));
        }
        
        if (title) product.title = title;
        if (description) product.description = description;
        if (price) product.price = price;
        if (stock) product.stock = stock;
        
        if(deleteArr?.length>0){

          for(let i=0;i<deleteArr.length ;i++){
            let imageToDelete = deleteArr[i];
            
            // await cloudinary.uploader.destroy(image.public_id);
            
            //! deleting these images from cloudinary
            await cloudinary.uploader.destroy(imageToDelete.public_id);

            //! deleting these images from database
            product.images = product.images.filter(
              img => img.public_id !== imageToDelete.public_id
            );
          }
        }
        // console.log("aaaaaaaaaaaa",JSON.parse(req.files.images));
        

        if(req.files?.images!=undefined){
          console.log("bbbbbbbbbbbb")
          let newImgArr = req.files.images;

          //! if one file is sent , it doesnt come as arr , so am adding direct file to array
          if (!Array.isArray(newImgArr)) {
            newImgArr = [newImgArr];
          }
          
          for(let j=0;j<newImgArr.length ;j++){
          console.log("cccccccccccc")
            //! uploading each new pic to cloudinary
            const uploaded = await cloudinary.uploader.upload(
              newImgArr[j].path,
              {
                folder: title,
              }
            );

            //! pushing each newimage link to database
            product.images.push({url:uploaded.secure_url, public_id : uploaded.public_id});

            console.log("newimg" , j ," to delete path -> ",newImgArr[j].path)
            await fs.promises.unlink(newImgArr[j].path);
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
  },




  deleteProduct : async (req,res,next)=>{

    try{
      let sellerId = req.userId;
      let productId = req.params.id;

      let product = await Product.findOne({
        _id : productId,
        sellerId 
      })

      if (!product) {
        return next(
          new HttpError("Product not found or unauthorized", 404)
        );
      }

      let imgs = product.images;
      
      for(let i=0;i<imgs.length;i++){
        let imageToDelete = imgs[i];
        await cloudinary.uploader.destroy(imageToDelete.public_id);
      }

      let j = await Product.deleteOne({
        _id : productId,
        sellerId 
      })
      
      if(j.deletedCount !== 0){
        res.status(200).json({
          "message":"product deleted"
        })
      }else{
        return next(
          new HttpError("Failed to delete product", 400)
        );
      }
    }
    catch(e){
      return next(new HttpError(e.message,400))
    }
  }
}