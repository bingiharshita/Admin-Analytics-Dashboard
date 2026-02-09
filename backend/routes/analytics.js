const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");
const isAdmin = require("../middleware/isAdmin");

const router = express.Router();

router.get("/stats", auth, isAdmin, async (req, res) => {
  const totalUsers = await User.countDocuments();
  const adminCount = await User.countDocuments({ role: "admin" });
  const userCount = await User.countDocuments({ role: "user" });

  res.json({ totalUsers, adminCount, userCount });
});

module.exports = router;
