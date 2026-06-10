import mongoose, { Schema } from "mongoose";
const OrderSchema = new Schema({

  userId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "User",
    required : true
  },
  sellerId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "User",
    required : true
  },

  product : {
    type : {
      title: String,
      productId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Product",
        required : true
      },
      quantity : {
        type : Number,
        required : true,
        min: 1
      },
      price : {
        type : Number,
        required : true
      },
      
      image : {
        type : String
      },
    },
  },

  totalAmount : {
    type : Number,
    required : true
  },

  status : {
    type:String , 
    enum : [ "pending",
    "confirmed",
    "shipped",
    "delivered",
    "cancelled"],
    default : "pending"
  },

  address : {
    type : {
      fullName : { type:String, required:true } , 
      phone : { type:String, required:true } , 
      street : { type:String, required:true },
      city : { type:String, required:true } , 
      state : { type:String, required:true } ,
      pincode : { type:String, required:true } , 
      country : { type:String, required:true }
    },
    required:true
  },

  paymentMethod : {
    type : String , 
    enum : ["COD","ONLINE"],
    required:true
  }
  
} , {timestamps : true});

const Order = mongoose.model("Order", OrderSchema);

export default Order;