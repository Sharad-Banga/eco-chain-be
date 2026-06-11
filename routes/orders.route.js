import express from "express";
import { orderController } from "../controllers/orders.controller";
import { sellerAuthMiddleware, userAuthMiddleware } from "../middlewares/AuthMiddleware";
export  const  orderRouter = express.Router();


//! place Order
orderRouter.post("/orders",userAuthMiddleware, orderController.createOrder);

//! my (buyers) all orders
orderRouter.post("/orders/my",userAuthMiddleware, orderController.myOrders);

//! SELLER changing the status
orderRouter.patch("/orders/status/:id", sellerAuthMiddleware,orderController.changeStatus);


//! CANCLE ORDER
orderRouter.patch("/orders/cancel/:orderId" , userAuthMiddleware , orderController.cancleOrder)