import express from "express";
import Listing from "./listing.model.js"; // Check if your model file is named listing.model.js

const router = express.Router();

// 1. GET all listings (with search & category filter)
router.get("/", async (req, res) => {
  try {
    const { search, type } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { location: { $regex: search, $options: "i" } },
        { title: { $regex: search, $options: "i" } },
      ];
    }

    if (type && type !== "All") {
      query.type = type;
    }

    const listings = await Listing.find(query).sort({ createdAt: -1 });
    res.status(200).json({ listings });
  } catch (error) {
    console.error("Error fetching listings:", error);
    res.status(500).json({ message: "Failed to fetch listings", error: error.message });
  }
});

// 2. GET a single listing by ID
router.get("/:id", async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.status(200).json(listing);
  } catch (error) {
    console.error("Error fetching single listing:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// 3. POST a new listing (Add Property)
router.post("/", async (req, res) => {
  try {
    const newListing = new Listing(req.body);
    const savedListing = await newListing.save();
    res.status(201).json({ message: "Property added successfully", listing: savedListing });
  } catch (error) {
    console.error("Error creating listing:", error);
    res.status(500).json({ message: "Failed to add property", error: error.message });
  }
});

// 4. DELETE a listing by ID (When room is rented out)
router.delete("/:id", async (req, res) => {
  try {
    const deletedListing = await Listing.findByIdAndDelete(req.params.id);
    if (!deletedListing) {
      return res.status(404).json({ message: "Property not found" });
    }
    res.status(200).json({ message: "Property deleted successfully" });
  } catch (error) {
    console.error("Error deleting listing:", error);
    res.status(500).json({ message: "Failed to delete property", error: error.message });
  }
});

export default router;
