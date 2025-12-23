const express = require('express');
const router = express.Router();
const { adminLogin, getAdminProfile } = require('../controllers/adminAuthController.js');
const { adminProtect } = require('../middleware/adminAuth');

// Public route
router.post('/login', adminLogin);

// Protected routes
router.get('/me', adminProtect, getAdminProfile);

module.exports = router;
