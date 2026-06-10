import express from "express";
import {productRouter} from "./routes/product.routes.js"
import dbConnect from "./config/db.js"
import { authRouter } from "./routes/auth.route.js";
import { reviewRouter } from "./routes/review.route.js";
dbConnect();
const app = express();

app.use(express.json());

app.use("/products", productRouter);

app.use('/auth', authRouter);

app.use('/review', reviewRouter);


app.use((err,req,res,next)=>{
  let statusCode = err.code;
  res.status(statusCode).json({
    "errorMessage" : err.message
  })
})

app.listen(3000,()=>{
  console.log("server connected")
})