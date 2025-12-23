const mongoose = require("mongoose");

const EnrollmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  price: { type: String, required: false },
  selectedSessions: { type: Object, required: true }, // CHANGED: Store selected sessions {Monday: true, Tuesday: false, ...}
  sessionsPerWeek: { type: Number, required: true }, // NEW: Number of selected sessions per week
  basePrice: { type: Number, required: true }, // NEW: Original course price
  proratedPrice: { type: Number, required: true },
  enrolledAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Enrollment", EnrollmentSchema);
