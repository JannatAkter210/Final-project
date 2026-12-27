import Listing from "./listing.model.js";

export const getAllListings = async (req, res, next) => {
  try {
    const { search, type } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
      ];
    }
    if (type && type !== "All") {
      query.type = type;
    }

    const listings = await Listing.find(query)
      .populate("owner", "fullName email")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: listings, listings });
  } catch (error) {
    next(error);
  }
};

export const getSingleListing = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id).populate("owner", "fullName email");
    if (!listing) {
      res.status(404);
      throw new Error("Property not found");
    }
    res.status(200).json({ success: true, data: listing, listing });
  } catch (error) {
    next(error);
  }
};

export const createListing = async (req, res, next) => {
  try {
    const listing = await Listing.create({
      ...req.body,
      owner: req.user._id,
    });
    res.status(201).json({ success: true, data: listing, listing });
  } catch (error) {
    res.status(400);
    next(error);
  }
};
