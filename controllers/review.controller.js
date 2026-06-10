import { HttpError } from "http-error";
import Review from "../models/review.model.js";



export const reviewController = {


  addReview :async (req,res,next)=>{
    const {rating , comment} = req.body;
    const productId = req.params.productId;
    const userId = req.userId;
    try{
      const review = await Review.create({
          userId,
          productId,
          rating,
          comment
      })
      res.json({
        "message" : "review added",
        review
      })
    }
    catch(e){
      return next(new HttpError("REVIEW NOT ADDED", 500));
    }
  },


  getMyReview : async (req,res,next)=>{

    try{

      let productId = req.params.productId;
      let userId = req.userId;

      let review = await Review.find({
        productId ,
        userId
      })

      res.json({
        "message":"this is ur review",
        review
      })
    }
    catch(e){
      return next(new HttpError(e.message,400))
    }
  },


  editReview : async (req,res,next)=>{

    try{
      let reviewId = req.params.reviewId;
      console.log("zzz",reviewId)
      let {rating , comment } = req.body;
      let review = await Review.findById(reviewId);
      
      if (!review) {
        return next(new HttpError("Review not found", 404));
      }
      if(comment){
        review.comment = comment;
      }
      if(rating){
        review.rating = rating;
      }
      await review.save();
      res.json({
        "msg":"review edit done"
      })
    }
    catch(e){
      return next(new HttpError(e.message,400))
    }
  },

  deleteReview : async(req,res,next)=>{

    try{
      let reviewId = req.params.reviewId;
      let review = await Review.deleteOne({
        _id : reviewId
      })

      if(review.deletedCount!==0){
          res.json({
            "message":"REVIEW DELETED"
          })
      }
    }
    catch(e){
      return next(new HttpError(e.message,400))
    }
  },

  allReviews : async(req,res,next)=>{

    try{
      let productId = req.params.productId;

      let reviews = await Review.find({productId:productId});

      res.json({
        "all reviews": reviews
        
      })
    }
    catch(e){
      return next(new HttpError(e.message,400))
    }
  }

}