const express = require('express');
const { adminProtect } = require("../middleware/adminAuth");
const { getLoginActivity } = require("../controllers/loginActivityController.js");

const router = express.Router();

// Admin route to fetch all login logs
router.get("/", adminProtect, getLoginActivity);

module.exports = router;
