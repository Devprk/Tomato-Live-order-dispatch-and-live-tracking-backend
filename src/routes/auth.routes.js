
const express = require("express");

const router = express.Router();

const {
  register,
  login
} = require("../controllers/auth.controller");

const User = require("../models/User");
const { protect } = require("../middleware/auth.middleware");

// Registration
router.post("/register", register);

// Login
router.post("/login", login);

// Get logged-in customer profile
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

console.log("AUTH ROUTES LOADED");

module.exports = router;
