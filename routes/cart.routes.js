import express from "express";
import { userAuthMiddleware } from "../middlewares/AuthMiddleware";
import { cartController } from "../controllers/cart.controller";
export  const  cartRouter = express.Router();


// adding items to card
// while adding items to card , keep adding {productID , quantity} to an array ( ON FE )
cartRouter.post("/post" ,userAuthMiddleware, cartController.postCart);



// delting items from cart
cartRouter.delete("/cart/:productId" ,userAuthMiddleware, cartController.deleteItemFromCart);



// showing items in cart
cartRouter.get("/cart" ,userAuthMiddleware, cartController.showCart);





// deleting all items in cart

cartRouter.delete("/cart" ,userAuthMiddleware, cartController.clearCart);




// chaning quantity in cart
cartRouter.patch("/post/quantity/:productId" ,userAuthMiddleware, cartController.changeQuantity);





//buy from cart ( NO API NEEDED , EVERYTHING FROM FE)
/*  

- sending array of {productId , quantity} to order route from FE
- after recieving the order confirmation , sending dlt all itms in cart request from F.E.


*/