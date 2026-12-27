
const Order = require("../models/Order");

// CREATE ORDER
const createOrder = async (req, res) => {
  try {
    const { restaurant, items } = req.body;
    const idempotencyKey = req.headers["idempotency-key"];

    if (!idempotencyKey) {
      return res.status(400).json({
        success: false,
        message: "Idempotency-Key header is required"
      });
    }

    if (!restaurant || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Restaurant and order items are required"
      });
    }

    const existingOrder = await Order.findOne({
      customer: req.user.id,
      idempotencyKey
    });

    if (existingOrder) {
      return res.status(200).json({
        success: true,
        order: {
          id: existingOrder._id,
          status: existingOrder.status,
          total: existingOrder.total
        }
      });
    }

    let total = 0;

    for (const item of items) {
      if (
        !item.name ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        typeof item.price !== "number" ||
        !Number.isFinite(item.price) ||
        item.price < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid order item"
        });
      }

      total += item.quantity * item.price;
    }

    const order = await Order.create({
      customer: req.user.id,
      restaurant,
      items,
      total,
      idempotencyKey,
      status: "PLACED",
      paymentStatus: "PENDING",
      statusHistory: [
        {
          status: "PLACED",
          note: "Order created"
        }
      ]
    });

    return res.status(201).json({
      success: true,
      order: {
        id: order._id,
        status: order.status,
        total: order.total
      }
    });

  } catch (error) {
    console.error("CREATE ORDER ERROR:", error);

    if (error.code === 11000) {
      const existingOrder = await Order.findOne({
        customer: req.user.id,
        idempotencyKey: req.headers["idempotency-key"]
      });

      if (existingOrder) {
        return res.status(200).json({
          success: true,
          order: {
            id: existingOrder._id,
            status: existingOrder.status,
            total: existingOrder.total
          }
        });
      }
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create order"
    });
  }
};


// GET ORDER BY ID
const getOrder = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID"
      });
    }

    const order = await Order.findById(id)
      .populate("customer", "name email")
      .populate("restaurant", "name email");

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    const userId = req.user.id.toString();
    const role = req.user.role;

    const isCustomer = order.customer._id.toString() === userId;
    const isRestaurant = order.restaurant._id.toString() === userId;
    const isAdmin = role === "admin";

    if (!isCustomer && !isRestaurant && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to view this order"
      });
    }

    return res.status(200).json({
      success: true,
      order: {
        id: order._id,
        customer: order.customer,
        restaurant: order.restaurant,
        rider: order.rider,
        items: order.items,
        total: order.total,
        status: order.status,
        paymentStatus: order.paymentStatus,
        statusHistory: order.statusHistory,
        riderAssignedAt: order.riderAssignedAt,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt
      }
    });

  } catch (error) {
    console.error("GET ORDER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch order"
    });
  }
};

module.exports = {
  createOrder,
  getOrder
};
