const Listing = require("../models/listing.js")
const review = require ("../models/review.js");
const { cloudinary } = require("../cloudConfig");


// GET all listings
module.exports.index = async (req, res) => {
    const { category } = req.query;
    let filter = {};
    if (category) {
        filter.category = category;
    }
    const allListings = await Listing.find(filter);
    res.json(allListings);
};



// POST create new listing
module.exports.createNew = async (req, res) => {
    const listing = new Listing(req.body);
    listing.owner = req.user._id;
   if (req.files && req.files.length > 0) {
    listing.images = [{
        url: req.files[0].path,
        filename: req.files[0].filename,
    }];

}
    await listing.save();
    res.status(201).json({ message: "Listing created!", listing });
};

// GET single listing
module.exports.renderShow = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({ path: "reviews", populate: { path: "author" } })
        .populate("owner");
    if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
    }
    res.json(listing);
};



// PUT update listing
module.exports.update = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findByIdAndUpdate(id, { ...req.body }, { new: true });
    if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
    }
    if (req.files && req.files.length > 0) {
    listing.images = [{
        url: req.files[0].path,
        filename: req.files[0].filename,
    }];
        await listing.save();
    }
    res.json({ message: "Listing updated!", listing });
};

// DELETE listing
module.exports.destroy = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        return res.status(404).json({ error: "Listing not found" });
    }
    if (listing.images && listing.images.length > 0) {
        for (let img of listing.images) {
            await cloudinary.uploader.destroy(img.filename);
        }
    }
    await Listing.findByIdAndDelete(id);
    res.json({ message: "Listing deleted!" });
};