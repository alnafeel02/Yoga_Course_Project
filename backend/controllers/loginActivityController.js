const LoginActivity = require("../models/LoginActivity.js");


exports.getLoginActivity = async (req, res) => {
  try {
    const logs = await LoginActivity.find()
      .sort({ time: -1 }) // latest first
      .populate("userId", "name email");

    res.json({ success: true, logs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
