import express from "express";
import { createBooking, getMyBookings, deleteBooking } from "./booking.controller.js";
import { protect } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/my-bookings", protect, getMyBookings);
router.delete("/:id", protect, deleteBooking);

export default router;
