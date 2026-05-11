const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const { listingSchema } = require("../Schema.js");
const ExpressError = require("../Utils/ExpressError.js");
const { reviewSchema } = require("../Schema.js");


module.exports.validateListing = (req,res,next) => {
    let { error } = listingSchema.validate(req.body, { abortEarly: false });
    if(error) {
      let errMsg = error.details.map((el) => el.message).join(",");
      throw new ExpressError(400, errMsg);
    } else {
      next();
    }
  };

 module.exports.validatereview = (req,res,next) => {
    let { error } = reviewSchema.validate(req.body, { abortEarly: false });
    if(error) {
      let errMsg = error.details.map((el) => el.message).join(",");
      throw new ExpressError(400, errMsg);
    } else {
      next();
    }
  };

module.exports.islogin = (req, res, next) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "You must login first!" });
    }
    next();
};


module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing.owner.equals(req.user._id)) {
        return res.status(403).json({ error: "You are not the owner!" });
    }
    next();
};


module.exports.isReviewAuthor = async (req, res, next) => {
    const { reviewId } = req.params;
    const foundReview = await Review.findById(reviewId);
    if (!foundReview) {
        return res.status(404).json({ error: "Review not found!" });
    }
    if (!foundReview.author.equals(req.user._id)) {
        return res.status(403).json({ error: "You are not the author!" });
    }
    next();
};