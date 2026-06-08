import mongoose, { Schema } from "mongoose";
const OrderSchema = new Schema({

  userId : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "User",
    required : true
  },

  products : {
    type : [{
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
      sellerId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
      },
    }],
    default : []
  },

  totalAmount : {
    type : Number,
    required : true
  },

  status : {
    type:String , 
    enum : ["pending", "shipped", "delivered"],
    default : "pending"
  },

  address : {
    type : {
      fullName : String , 
      phone : String , 
      street : String,
      city : String , 
      state : String ,
      pincode : String , 
      country : String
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