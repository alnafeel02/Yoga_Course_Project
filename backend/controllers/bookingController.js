const Booking = require("../models/Booking");
const Notification = require("../models/Notification");

// Create a new booking
exports.createBooking = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      course,
      selectedDate,
      selectedTime,
      notes,
    } = req.body;

    if (
      !fullName ||
      !email ||
      !phone ||
      !course ||
      !selectedDate ||
      !selectedTime
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields",
      });
    }

    const existingBooking = await Booking.findOne({
      course,
      selectedDate: new Date(selectedDate),
      selectedTime,
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message:
          "This time slot is already booked. Please choose another slot.",
      });
    }

    const booking = new Booking({
      fullName,
      email,
      phone,
      course,
      selectedDate: new Date(selectedDate),
      selectedTime,
      notes,
    });

    await booking.save();

    // CREATE NOTIFICATION FOR ADMIN
    const notification = new Notification({
      type: "booking",
      title: "New Slot Booking",
      message: `${fullName} booked a slot for ${course} on ${new Date(
        selectedDate
      ).toLocaleDateString()} at ${selectedTime}`,
      relatedId: booking._id,
      relatedData: {
        fullName,
        email,
        phone,
        course,
        selectedDate,
        selectedTime,
      },
      isRead: false,
    });

    await notification.save();

    res.status(201).json({
      success: true,
      message: "Booking created successfully!",
      booking,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all bookings (Admin)
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      total: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get bookings by email
exports.getBookingsByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    const bookings = await Booking.find({ email }).sort({ createdAt: -1 });

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No bookings found for this email",
      });
    }

    res.json({
      success: true,
      total: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get bookings by course
exports.getBookingsByCourse = async (req, res) => {
  try {
    const { course } = req.params;

    const bookings = await Booking.find({ course }).sort({ createdAt: -1 });

    res.json({
      success: true,
      total: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get available time slots for a specific date and course
exports.getAvailableSlots = async (req, res) => {
  try {
    const { course, date } = req.query;

    if (!course || !date) {
      return res.status(400).json({
        success: false,
        message: "Course and date are required",
      });
    }

    const allSlots = [
      "6:00 AM",
      "7:00 AM",
      "8:00 AM",
      "5:00 PM",
      "6:00 PM",
      "7:00 PM",
    ];

    // Find booked slots for the given date and course
    const bookedSlots = await Booking.find({
      course,
      selectedDate: new Date(date),
    }).select("selectedTime");

    const bookedTimes = bookedSlots.map((b) => b.selectedTime);
    const availableSlots = allSlots.filter(
      (slot) => !bookedTimes.includes(slot)
    );

    res.json({
      success: true,
      availableSlots,
      bookedSlots: bookedTimes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update booking status
exports.updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { bookingStatus } = req.body;

    if (
      !bookingStatus ||
      !["Confirmed", "Pending", "Cancelled"].includes(bookingStatus)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status",
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      id,
      { bookingStatus },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.json({
      success: true,
      message: "Booking status updated successfully!",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Cancel a booking
exports.cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findByIdAndUpdate(
      id,
      { bookingStatus: "Cancelled" },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.json({
      success: true,
      message: "Booking cancelled successfully!",
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete a booking (Admin only)
exports.deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findByIdAndDelete(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.json({
      success: true,
      message: "Booking deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
