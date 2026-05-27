const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("../schema.js");
const Listing = require("../models/listing.js")
const {isLoggedIn} = require("./middleware.js")
const {isOwner} = require("./middleware.js")
const listingController = require("../controllers/listings.js")
const multer = require('multer');
// const {storage} = require("../cloudConfig.js");
const upload = multer({dest: "uploads/"});

const validateListing = (req, res, next) => {
    let {error} = listingSchema.validate(req.body);
    if(error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else{
        next();
    }
};

router.route("/")
.get(wrapAsync(listingController.index))
.post(isLoggedIn, upload.single('listing[image]'), validateListing, wrapAsync(listingController.createListing));

//NEW ROUTE
router.get("/new", isLoggedIn, listingController.renderNewForm);

router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn, isOwner, upload.single('listing[image]'), wrapAsync (listingController.updateListing))
.delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

//INDEX ROUTE
// router.get("/", wrapAsync(listingController.index))
//SHOW ROUTE
// router.get("/:id", wrapAsync(listingController.showListing))
//CREATE ROUTE
// router.post("/", validateListing, isLoggedIn, wrapAsync(listingController.createListing))
//EDIT ROUTE
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm))
//Update Route
// router.put("/:id",isLoggedIn, isOwner, wrapAsync (listingController.updateListing))
//DELETE ROUTE
// router.delete("/:id",isLoggedIn, isOwner, wrapAsync(listingController.destroyListing))

module.exports = router;