const express = require("express");
const router = express.Router();
const {
  createBooking,
  getAllBookings,
  getBookingsByEmail,
  getBookingsByCourse,
  getAvailableSlots,
  updateBookingStatus,
  cancelBooking,
  deleteBooking,
} = require("../controllers/bookingController");

// Public routes
router.post("/bookings", createBooking);
router.get("/bookings/available-slots", getAvailableSlots);
router.get("/bookings/email/:email", getBookingsByEmail);

// Admin routes
router.get("/bookings", getAllBookings);
router.get("/bookings/course/:course", getBookingsByCourse);
router.put("/bookings/:id/status", updateBookingStatus);
router.put("/bookings/:id/cancel", cancelBooking);
router.delete("/bookings/:id", deleteBooking);

module.exports = router;
