



// get my review
reviewRouter.get("/my/:productId", authMiddleware, getMyReview );


// add review
reviewRouter.post("/:productId", authMiddleware, addReview);


// edit review
reviewRouter.patch("/:reviewId", authMiddleware , editReview);


// delete review
reviewRouter.delete( "/:reviewId", authMiddleware, deleteReview );