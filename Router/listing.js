const express = require ("express");
const router = express.Router();
const wrapAsync = require("../Utils/wrapAsync.js");
const { islogin, isOwner, validateListing } = require("../middleware/middleWare.js");
const listingControl = require("../controllers/listings.js");
const multer = require("multer");
const {storage} = require ("../cloudConfig.js");
const upload = multer({ storage });


    router.route("/")
    .get( wrapAsync(listingControl.index))
    .post(islogin, upload.any(), validateListing, wrapAsync(listingControl.createNew));

    router.route("/:id")
    .get(wrapAsync(listingControl.renderShow))
    .put(islogin, isOwner,upload.array("image", 5), validateListing, wrapAsync(listingControl.update))
    .delete(islogin,isOwner, wrapAsync(listingControl.destroy));
    

  module.exports = router;