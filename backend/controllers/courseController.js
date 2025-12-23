const cloudinary = require("../config/cloudinary");
const Course = require("../models/Course.js");

// Get all courses
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: courses.length,
      courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single course
exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create course (Admin only)
// Create course with image upload
exports.createCourse = async (req, res) => {
  try {
    const { title, price, description, duration, ...rest } = req.body;

    if (!title || !price || !description || !duration) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide all required fields: title, price, description, duration",
      });
    }
    let imageUrl =
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&h=300&fit=crop";

    if (req.file) {
      const uploaded = await new Promise((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "courses" }, (err, result) => {
            if (err) reject(err);
            else resolve(result);
          })
          .end(req.file.buffer);
      });

      imageUrl = uploaded.secure_url;
    }

    const course = await Course.create({
      title,
      price,
      description,
      duration,
      image: imageUrl,
      fullDescription: rest.fullDescription || description,
      students: rest.students || "0",
      rating: rest.rating || "5",
      instructor: rest.instructor || "Expert Instructor",
      instructorBio: rest.instructorBio || "",
      schedule: rest.schedule || "Flexible schedule",
      whatYouLearn:
        typeof rest.whatYouLearn === "string"
          ? JSON.parse(rest.whatYouLearn)
          : rest.whatYouLearn || [],
      includes:
        typeof rest.includes === "string"
          ? JSON.parse(rest.includes)
          : rest.includes || [],
      status: rest.status || "Active",
      level: rest.level || "Beginner",
    });

    res.status(201).json({
      success: true,
      message: "Course created successfully",
      course,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update course (Admin only)
exports.updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      level,
      price,
      description,
      fullDescription,
      duration,
      students,
      rating,
      instructor,
      instructorBio,
      schedule,
      whatYouLearn,
      includes,
      status,
    } = req.body;
    const updateFields = {
      title,
      level,
      price,
      description,
      fullDescription,
      duration,
      students,
      rating,
      instructor,
      instructorBio,
      schedule,
      whatYouLearn,
      includes,
      status,
      updatedAt: new Date(),
    };
     if (typeof whatYouLearn === "string")
       updateFields.whatYouLearn = JSON.parse(whatYouLearn);
     else updateFields.whatYouLearn = whatYouLearn;

     if (typeof includes === "string")
       updateFields.includes = JSON.parse(includes);
     else updateFields.includes = includes;

   if (req.file) {
     const uploaded = await new Promise((resolve, reject) => {
       cloudinary.uploader
         .upload_stream({ folder: "courses" }, (err, result) => {
           if (err) reject(err);
           else resolve(result);
         })
         .end(req.file.buffer);
     });

     updateFields.image = uploaded.secure_url;
   }
   // keep existing image if no new file
   else if (req.body.image) {
     updateFields.image = req.body.image;
   }

    const course = await Course.findByIdAndUpdate(
      id,
      updateFields, // <-- Use the dynamically built object
      { new: true, runValidators: true }
    );

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      course,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete course (Admin only)
exports.deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await Course.findByIdAndDelete(id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


