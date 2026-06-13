import mongoose, { Schema } from "mongoose";
import User from "./user.model.js";
import Product from "./product.model.js"

const CartSchema = new Schema({

  userId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : User,
    required : true,
  },
  productId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : Product,
    required : true
  },
  quantity :{
    type : Number,
    required : true
  }

}, {timestamps:true})

const Cart = mongoose.model("Cart" , CartSchema);

export default Cart;