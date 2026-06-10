import mongoose, { Schema }  from "mongoose";
import User from "./user.model.js";
import Product from "./product.model.js";

const reviewSchema = new Schema({

  userId :{
    type : mongoose.Schema.Types.ObjectId,
    ref : "User",
    required : true
  },

  productId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : Product,
    required : true

  },

  rating :{
    type : Number,
    default : 0,
    required : true,
    min  :1,
    max : 5
  },
  comment  : {
    type : String,

  }
  
} , {
  timestamps: {
    createdAt : true,
    updatedAt : false
  }
})

const Review = mongoose.model("Review",reviewSchema);

export default Review;