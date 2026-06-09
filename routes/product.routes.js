import express from "express";
export  const  productRouter = express.Router();

import {productController} from "../controllers/product.controller.js"
import { authMiddleware } from "../middlewares/AuthMiddleware.js";
import { upload } from "../middlewares/MulterMiddleware.js";


//! "" all public ""
// show all products
productRouter.get("/",productController.getAllProducts);   //** done */
// get specific product , with product id
productRouter.get("/:id",productController.getProduct);    //** done */



//! "" SELLER ""

//  add product
productRouter.post("/", authMiddleware,upload.fields([     //** done */
    {name :'images' ,maxCount:5}
]), productController.createProduct);


// get my all products
productRouter.get("/seller/my-products", authMiddleware, productController.getMyProducts);  //** done */


// update the product
productRouter.patch("/:id", authMiddleware,upload.fields([        //** done */
    {name :'images' ,maxCount:5}
]), productController.updateProduct);

// delete the product
productRouter.delete("/:id", authMiddleware, productController.deleteProduct);



// // get reviews by all the people , including mine
// productRouter.get("/reviews/:id",productController.getAllReviews);

// // post my review , if not already present
// productRouter.post("/reviews/:id",productController.addReview);

// // edit my review
// productRouter.patch("/reviews/:id",productController.editReview);
