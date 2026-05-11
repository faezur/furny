const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

// POST new review
module.exports.postReview = async (req, res) => {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
    }

    const newReview = new Review(req.body);
    newReview.author = req.user._id;

    await newReview.save();

    listing.reviews.push(newReview._id);
    await listing.save();

    res.status(201).json({ message: "Review posted!", review: newReview });
};

// DELETE review
module.exports.destroyReview = async (req, res) => {
    let { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);

    res.json({ message: "Review deleted!" });
};