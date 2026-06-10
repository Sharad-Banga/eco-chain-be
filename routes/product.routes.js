import express from "express";
export  const  productRouter = express.Router();

import {productController} from "../controllers/product.controller.js"
import {  sellerAuthMiddleware } from "../middlewares/AuthMiddleware.js";
import { upload } from "../middlewares/MulterMiddleware.js";


//! "" all public ""

//** done */
// show all products
productRouter.get("/",productController.getAllProducts); 

//** done */
// get specific product , with product id
productRouter.get("/:id",productController.getProduct);    



//! "" SELLER ""

//** done */
//  add product
productRouter.post("/", sellerAuthMiddleware,upload.fields([     
    {name :'images' ,maxCount:5}
]), productController.createProduct);

//** done */
// get my all products
productRouter.get("/seller/my-products", sellerAuthMiddleware, productController.getMyProducts);  

//** done */
// update the product
productRouter.patch("/:id", sellerAuthMiddleware,upload.fields([        
    {name :'images' ,maxCount:5}
]), productController.updateProduct);

//** done */
// delete the product
productRouter.delete("/:id", sellerAuthMiddleware, productController.deleteProduct);