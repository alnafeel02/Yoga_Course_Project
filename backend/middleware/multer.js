const multer = require("multer");

// Store file in memory (no CloudinaryStorage needed)
const storage = multer.memoryStorage();

module.exports = multer({ storage });
