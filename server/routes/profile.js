const express = require("express");
const router = express.Router();
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");

// Save / update profile
router.post("/", authMiddleware, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { profile: { ...req.body, updatedAt: new Date() } },
      { new: true, runValidators: false },
    );
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "Profile saved", profile: user.profile });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Get profile
router.get("/", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("profile");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ profile: user.profile });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
