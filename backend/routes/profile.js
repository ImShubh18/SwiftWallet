  const express = require("express");
  const router = express.Router();
  const User = require("../models/User");

  // Get user profile
  router.get("/", async (req, res) => {
    try {
      const user = await User.findById(req.user.id).select("-password");
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Error fetching profile" });
    }
  });

  // Update user profile
  router.put("/", async (req, res) => {
    try {
      const { name, email } = req.body;
      const updatedUser = await User.findByIdAndUpdate(
        req.user.id,
        { name, email },
        { new: true }
      ).select("-password");
      res.json(updatedUser);
    } catch (error) {
      res.status(500).json({ message: "Error updating profile" });
    }
  });

  module.exports = router;
