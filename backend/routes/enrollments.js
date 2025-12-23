const express = require("express");
const router = express.Router();
const { adminProtect } = require("../middleware/adminAuth");
const {
  getAllEnrollments,
  enrollCourse,
  deleteEnrollment,
} = require("../controllers/enrollmentController");

// Admin get all enrollments
router.get("/", adminProtect, getAllEnrollments);

// User enroll in course
router.post("/", enrollCourse);
router.delete("/:id", adminProtect, deleteEnrollment);

module.exports = router;
