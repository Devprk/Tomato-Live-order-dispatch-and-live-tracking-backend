
const express = require("express");
const router = express.Router();

const {
  createOrder,
  getOrder
} = require("../controllers/order.controller");

const { protect } = require("../middleware/auth.middleware");

// Create new order
router.post("/", protect, createOrder);

// Get order by ID
router.get("/:id", protect, getOrder);

module.exports = router;
