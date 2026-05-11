const express = require ("express");
const router = express.Router();
const wrapAsync = require("../Utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware/middleWare.js");
const userControl = require ("../controllers/users.js");


router.post("/signup", wrapAsync(userControl.SignUpPost));

router.post("/login", passport.authenticate("local", {
    failureRedirect: "/login",
    failureMessage: true,
}), userControl.logInPost);

router.get("/logout", userControl.logOut);

module.exports = router;