const express = require("express");
const Order = require("../models/Order");
const auth = require("../middleware/auth");
const router = express.Router();

// GET USER ORDERS - GET /api/orders/user
router.get("/user", auth, async (req, res) => {
  try {
    const orders = await Order.find({ customerId: req.user.id })
      .populate("cookId", "businessName")
      .sort({ createdAt: -1 });

    res.json({
      message: `Found ${orders.length} orders`,
      orders,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error fetching orders" });
  }
});

// GET SINGLE ORDER - GET /api/orders/:id
router.get("/:id", auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("cookId", "businessName")
      .populate("customerId", "firstName lastName email");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Check if user owns this order or is the cook
    if (
      order.customerId._id.toString() !== req.user.id &&
      order.cookId?.userId?.toString() !== req.user.id
    ) {
      return res
        .status(403)
        .json({ message: "Not authorized to view this order" });
    }

    res.json({ order });
  } catch (error) {
    res.status(500).json({ message: "Server error fetching order" });
  }
});

// CREATE NEW ORDER - POST /api/orders
router.post("/", auth, async (req, res) => {
  try {
    console.log("=== INCOMING ORDER DATA ===");
    console.log("Request body:", JSON.stringify(req.body, null, 2));
    console.log("========================");

    const {
      cookId,
      items,
      subtotal,
      totalAmount,
      deliveryAddress,
      specialInstructions,
    } = req.body;

    const order = new Order({
      customerId: req.user.id,
      cookId,
      items,
      subtotal,
      totalAmount,
      deliveryAddress,
      specialInstructions,
      status: "pending",
    });

    await order.save();

    res.status(201).json({
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    console.error("Create order error:", error);
    res.status(500).json({ message: "Server error creating order" });
  }
});

// UPDATE ORDER STATUS - PATCH /api/orders/:id/status
router.patch("/:id/status", auth, async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = [
      "pending",
      "confirmed",
      "preparing",
      "ready",
      "delivered",
      "cancelled",
    ];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();

    res.json({
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error("Update order status error:", error);
    res.status(500).json({ message: "Server error updating order status" });
  }
});

// CANCEL ORDER - DELETE /api/orders/:id
router.delete("/:id", auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Only allow cancellation if order is pending or confirmed
    if (!["pending", "confirmed"].includes(order.status)) {
      return res.status(400).json({
        message: "Cannot cancel order in current status",
      });
    }

    // Check if user owns this order
    if (order.customerId.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to cancel this order" });
    }

    order.status = "cancelled";
    await order.save();

    res.json({
      message: "Order cancelled successfully",
    });
  } catch (error) {
    console.error("Cancel order error:", error);
    res.status(500).json({ message: "Server error cancelling order" });
  }
});

module.exports = router;
