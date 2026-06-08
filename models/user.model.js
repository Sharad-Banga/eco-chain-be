import mongoose, { mongo, Schema } from "mongoose";

const userSchema = new Schema({
  
  name : {
    type : String,
    required : true,
    trim : true
  },
  email :{
    type : String,
    required : true,
    unique: true,
    lowercase : true,
    trim : true
  },
  password : {
    type : String,
    required : true,
    minLength : 6
  },
  role : {
    type : String,
    emun: ["user", "seller"],
    default: "user"
  }
})


const User = mongoose.model("User", userSchema);

export default User;