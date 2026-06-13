import { HttpError } from "http-error";
import Cart from "../models/cart.model.js";


export const cartController = {

  postCart : async (req , res , next )=>{
    try{
      let {productId , quantity} = req.body;
      let userId = req.userId;

      const product = await Product.findById(productId);

      if (!product) {
        return next(
          new HttpError("Product not found", 404)
        );
      }
      
      let cartItem = await Cart.findOne({
        userId,
        productId
      })

      if(cartItem){
        cartItem.quantity +=1;
        await cartItem.save();
      }
      else{
        let newCartItem = await Cart.create({
          userId,
          productId,
          quantity
        })
      }

      res.json({
        "message" : "ITEM ADDED TO CART"
      })
    }
    catch(e){
      return next(new HttpError(e.message , 400))
    }
  },


  deleteItemFromCart : async (req,res,next)=>{
    
    const userId = req.userId;
    const productId = req.params.productId;
    try{
      const deletedItem = await Cart.deleteOne({
        userId , 
        productId
      })
      if(deletedItem.deletedCount!=0){
        res.status(200).json({
          "message" : "ITEM DELETED"
        })
      }
      else{
        return next(new HttpError("ITEM NOT DELTED" , 400))
      }
    }
    catch(e){
        return next(new HttpError(e.message , 400))
    }
  },


  showCart : async (req,res,next)=>{
    
    try{
      let userId = req.userId;

      let cartItems = await Cart.find({
        userId
      }).populate("productId");

      res.json({
        "msg" :cartItems
      })
    }
    catch(e){
        return next(new HttpError(e.message, 400));
    }
  },

  clearCart : async (req , res , next)=>{

    try{
      let userId = req.userId;

      let clearAll = await Cart.deleteMany({userId});

      if(clearAll.deletedCount!=0){
        res.status(200).json({
          "message" : "ITEM DELETED"
        })
      }
      else{
        return next(new HttpError("ITEMS NOT DELTED" , 400))
      }
    }
    catch(e){
        return next(new HttpError(e.message, 400));
    }
  },


  changeQuantity : async (req , res , next)=>{

    try{
      const { quantity} = req.body;
      const userId = req.userId;
      const productId  = req.params.productId;

      const product = await Product.findById(productId);

      if (!product) {
        return next(
          new HttpError("Product not found", 404)
        );
      }
      
      let itemToChange = await Cart.findOne({
        userId,
        productId
      })

      if(itemToChange){
        let newQuantity = itemToChange.quantity + quantity;

        if (newQuantity > product.stock) {
          return next(
            new HttpError(
              `Only ${product.stock} items available`,
              400
            )
          );
        }
        else if(newQuantity < 1){
            return next(
              new HttpError(
                "Quantity must be at least 1",
                400
              )
            );
        }
        else{
          itemToChange.quantity = newQuantity;
          await itemToChange.save();
        }
      }
      else{
        return next(new HttpError("item is not in cart",400))
      }

      res.json({
        "message" : "QUANTITY CHNGED  "
      })
    }
    catch(e){
      return next(new HttpError(e.message , 400))
    }

  }




}