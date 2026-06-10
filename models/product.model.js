import mongoose, { Schema } from "mongoose";

const productSchema = new Schema({
  title : {
    type : String,
    required: true
  },
  description : {
    type : String,
    required: true
  },
  price : {
    type : Number,
    required : true
  },
  stock : {
    type : Number,
    required : true
  },
  images : {
    type : [{
      url: {
        type: String,
        required: true
      },
      public_id: {
        type: String,
        required: true
      }
  }],
    default: []
  },
  sellerId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "User"
  },
  avgRating: { 
    type: Number,
    default: 0 
  },
  numReviews: { 
    type: Number, 
    default: 0 
  }
} , {timestamps:true})

const Product = mongoose.model("Product" , productSchema);

export default Product;