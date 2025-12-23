const express = require('express');
const {
  getAllCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse
} = require('../controllers/courseController');
const { adminProtect } = require('../middleware/adminAuth');
const upload = require("../middleware/multer");


const router = express.Router();

// Public routes
router.get('/', getAllCourses);
router.get('/:id', getCourse);

// Admin protected routes
router.post('/', upload.single('image'), adminProtect, createCourse);
router.put("/:id", upload.single("image"), adminProtect, updateCourse);
router.delete('/:id', adminProtect, deleteCourse);

module.exports = router;