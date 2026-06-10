import { reviewController } from "../controllers/review.controller.js";
import { userAuthMiddleware } from "../middlewares/AuthMiddleware.js";

import express from "express";
export  const  reviewRouter = express.Router();

//** done */
// get my review
reviewRouter.get("/my/:productId", userAuthMiddleware, reviewController.getMyReview );

//** done */
// add review
reviewRouter.post("/:productId", userAuthMiddleware, reviewController.addReview);

//** done */
// edit review
reviewRouter.patch("/:reviewId", userAuthMiddleware , reviewController.editReview);

//** done */
// delete review
reviewRouter.delete( "/:reviewId", userAuthMiddleware, reviewController.deleteReview );

//** done */
// all reviews
reviewRouter.get( "/reviews/:productId", userAuthMiddleware, reviewController.allReviews );