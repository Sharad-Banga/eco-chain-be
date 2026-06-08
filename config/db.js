import mongoose from "mongoose";

async function dbConnect(){

  try{
    const conn = await mongoose.connect("mongodb://127.0.0.1:27017/eco-chain");
    console.log(conn.connection.host);
  }
  catch(err){
    console.log("error occurred :" ,err);
  }
}

export default dbConnect;