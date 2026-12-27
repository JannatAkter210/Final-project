import express from "express";
import { getAllListings, getSingleListing, createListing } from "./listing.controller.js";
import { protect } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", getAllListings);
router.get("/:id", getSingleListing);
router.post("/", protect, createListing);

export default router;
