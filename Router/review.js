const express = require ("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../Utils/wrapAsync.js");
const { islogin, isReviewAuthor, validatereview } = require("../middleware/middleWare.js");
const reviewControl = require ("../controllers/reviews.js");


//post
router.post("/",
    islogin, validatereview, wrapAsync (reviewControl.postReview));

//delete review
router.delete("/:reviewId",islogin,isReviewAuthor, wrapAsync (reviewControl.destroyReview));

module.exports = router;