import { HttpError } from "http-error";
import Order from "../models/order.model";

export const orderController = {

  //* CREATE ORDER */
createOrder: async (req, res, next) => {
  try {

    const { products, address, paymentMethod } = req.body;//! products is [{ productId , quantity }]
    const userId = req.userId;

    if (!products || products.length === 0) {
      return next(
        new HttpError(
          "Order must contain at least one product",
          400
        )
      );
    }

    const validatedProducts = [];

    //* Validation pass
    for (const item of products) {

      const product = await Product.findById(item.productId);

      if (!product) {
        return next(
          new HttpError(
            `Product ${item.productId} not found`,
            404
          )
        );
      }

      if (product.stock < item.quantity) {
        return next(
          new HttpError(
            `${product.title} has only ${product.stock} items left`,
            400
          )
        );
      }
      //! everything hpns here
      //! all validated products sent by user , are added to array validatedProducts
      validatedProducts.push({
        product,
        quantity: item.quantity
      });
    }

    const createdOrders = [];

    //! Create orders , reduce stock
    for (const item of validatedProducts) {

      const order = await Order.create({
        userId,

        sellerId: item.product.sellerId,

        product: {
          title: item.product.title,
          productId: item.product._id,
          quantity: item.quantity,
          price: item.product.price,
          image: item.product.images?.[0]?.url
        },

        totalAmount:
          item.product.price * item.quantity,

        address,
        paymentMethod
      });

      item.product.stock -= item.quantity;
      await item.product.save();

      createdOrders.push(order);
    }

    return res.status(201).json({
      message: "Orders created successfully",
      orders: createdOrders
    });

  } catch (e) {
    return next(new HttpError(e.message, 400));
  }
},


  //* ALL MY ORDERS
  myOrders : async (req,res,next)=>{

    try{
      const userId = req.userId;
      const myOrders = await Order.find({
        userId
      }).sort({ createdAt: -1 })
      if (myOrders.length === 0) {
        return res.status(200).json({
          message: "No orders found",
          myOrders: []
        });
      }
      res.status(200).json({
        "my all orders ":myOrders
      })
    }
    catch(e){
      return next(new HttpError(e.message , 400))
    }
  },

  //* SELLERS ORDERS

    sellerOrders : async (req,res,next)=>{

    try{
      const sellerId = req.userId;
      const sellerOrders = await Order.find({
        sellerId 
      }).sort({ createdAt: -1 })

      if (sellerOrders.length === 0) {
        return res.status(200).json({
          message: "No orders found",
          myOrders: []
        });
      }
      res.status(200).json({
        "my all orders ":sellerOrders
      })
    }
    catch(e){
      return next(new HttpError(e.message , 400))
    }
  },


  //! SELLER CHANGING ORDER STATUS
  changeStatus : async(req,res,next)=>{
    
    try{
        const productId = req.params.id;
        const sellerId = req.userId;

        const order = Order.findOneAndUpdate({
          sellerId,
          "product.productId" : productId
        },
          {
            status
          },
          {
            new: true
          }
        )
        if (!order) {
          return next(
            new HttpError("Order not found", 404)
          );
        }

        return res.status(200).json({
          message: "Order status updated",
          order
        });
    }
    catch(e){
      return next(new HttpError(e.message, 400));
    }
  }
  
,
  //! USER CANCELLING THE ORDER
  cancleOrder : async(req ,res, next)=>{

    try{

      const orderId = req.params.orderId;
      const userId = req.userId;

      const order = await Order.findOne({
        _id: orderId,
        userId
      });

      if (!order) {
        return next(
          new HttpError("Order not found", 404)
        );
      }

      if (
        order.status === "delivered" ||
        order.status === "cancelled" ||
        order.status === "shipped" ||
        order.status === "delivered"
      ) {
        return next(
          new HttpError(
            `Order is already ${order.status}`,
            400
          )
        );
      }

      const product = await Product.findById(
        order.product.productId
      );

      if (product) {
        product.stock += order.product.quantity;
        await product.save();
      }

      order.status = "cancelled";
      await order.save();

      return res.status(200).json({
        message: "Order cancelled successfully",
        order
      });



    }
    catch(e){
        return next(new HttpError(e.message, 400));
    }
  }
}