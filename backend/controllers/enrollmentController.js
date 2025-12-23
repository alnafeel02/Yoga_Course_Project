const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

const calculateProratedPrice = (basePrice, sessionsPerWeek) => {
  // If 4 sessions = full price, otherwise prorate
  const defaultSessions = 4;
  return (basePrice * sessionsPerWeek) / defaultSessions;
};

// Admin: Get all enrollments
exports.getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate("userId", "name email")
      .populate("courseId", "title price");

    const formatted = enrollments.map((e) => ({
      _id: e._id,
      user: e.userId,
      course: e.courseId,
      selectedSessions: e.selectedSessions,
      sessionsPerWeek: e.sessionsPerWeek,
      basePrice: e.basePrice,
      proratedPrice: e.proratedPrice.toFixed(2),
      enrolledAt: e.enrolledAt,
    }));

    res.json({ success: true, enrollments: formatted });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// User: Enroll in course
exports.enrollCourse = async (req, res) => {
  try {
    const { userId, courseId, selectedSessions } = req.body;
    if (!userId || !courseId || !selectedSessions)
      return res.status(400).json({ message: "Missing fields" });

    const enrollmentExists = await Enrollment.findOne({ userId, courseId });
    if (enrollmentExists)
      return res.status(400).json({ message: "Already enrolled" });
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });
    const sessionsPerWeek =
      Object.values(selectedSessions).filter(Boolean).length;
    if (sessionsPerWeek === 0)
      return res
        .status(400)
        .json({ message: "Please select at least one session" });

    // Calculate prorated price - Handle price as string or number
    let basePrice = course.price;

    // Convert to number if it's a string, remove $ or any non-numeric characters
    if (typeof basePrice === "string") {
      basePrice = parseFloat(basePrice.replace(/[^0-9.]/g, ""));
    } else {
      basePrice = parseFloat(basePrice);
    }

    // Validate that basePrice is a valid number
    if (isNaN(basePrice) || basePrice <= 0) {
      return res.status(400).json({ message: "Course price is invalid" });
    }
    const proratedPrice = calculateProratedPrice(basePrice, sessionsPerWeek);

    const enrollment = new Enrollment({
      userId,
      courseId,
      selectedSessions,
      sessionsPerWeek,
      basePrice,
      proratedPrice,
    });
    await enrollment.save();

    // Update course students count
    course.students = (course.students || 0) + 1;
    await course.save();
    res.json({
      success: true,
      enrollment,
      message: `Enrolled successfully! Price: $${proratedPrice.toFixed(
        2
      )} for ${sessionsPerWeek} sessions/week`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteEnrollment = async (req, res) => {
  try {
    const { id } = req.params;

    const enrollment = await Enrollment.findByIdAndDelete(id);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "Enrollment not found",
      });
    }
      const course = await Course.findById(enrollment.courseId);
      if (course) {
        course.students = Math.max(0, (course.students || 1) - 1);
        await course.save();
      }



    res.status(200).json({
      success: true,
      message: "Enrollment deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
