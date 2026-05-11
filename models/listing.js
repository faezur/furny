const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    images: [{
        url: String,
        filename: String,
    }],
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    category: {
        type: String,
        required: true,
        enum: ["furniture", "lighting", "clocks", "accessories", "toys"],
    },
    stock: {
        type: Number,
        required: true,
        default: 10,
    },
    rating: {
        type: Number,
        default: 0,
    },
    reviews: [{
        type: Schema.Types.ObjectId,
        ref: "Review",
    }],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
});
 
const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;