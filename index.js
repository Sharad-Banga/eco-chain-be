import express from "express";
import {productRouter} from "./routes/product.routes.js"
import dbConnect from "./config/db.js"
dbConnect();
const app = express();

app.use(express.json());

app.use("/products", productRouter)

app.use((err,req,res,next)=>{

  let statusCode = err.code;

  res.status(statusCode).json({
    "errorMessage" : err.message
  })
})

app.listen(3000,()=>{
  console.log("server connected")
})