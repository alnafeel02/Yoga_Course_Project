const express = require("express");
const router = express.Router();
const {
  getUnreadNotifications,
  getAllNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification,
} = require("../controllers/notificationController");

router.get("/notifications/unread", getUnreadNotifications);
router.get("/notifications", getAllNotifications);
router.put("/notifications/:id/read", markAsRead);
router.put("/notifications/mark-all-read", markAllAsRead);
router.delete("/notifications/:id", deleteNotification);

module.exports = router;
