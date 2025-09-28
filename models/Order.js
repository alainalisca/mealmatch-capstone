const mongoose = require("mongoose");

// This defines what an ORDER looks like
const orderSchema = new mongoose.Schema(
  {
    // Auto-generated order number
    orderNumber: { type: String, unique: true },

    // Who is involved
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    cookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cook",
      required: true,
    },

    // What they ordered
    items: [
      {
        recipeId: { type: mongoose.Schema.Types.ObjectId, ref: "Recipe" },
        recipeName: String, // Store name in case recipe gets deleted later
        quantity: { type: Number, required: true, min: 1 },
        unitPrice: { type: Number, required: true },
        totalPrice: { type: Number, required: true },
      },
    ],

    // Order Totals
    subtotal: { type: Number, required: true },
    totalAmount: { type: Number, required: true },

    // Delivery Information
    deliveryAddress: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      instructions: String, // Special delivery instructions
    },

    // Order Status
    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "preparing",
        "ready",
        "completed",
        "cancelled",
      ],
      default: "pending",
    },

    // Special Instructions
    specialInstructions: String,

    // Timeline (when things happened)
    confirmedAt: Date,
    prepStartedAt: Date,
    readyAt: Date,
    completedAt: Date,
  },
  {
    timestamps: true,
  }
);

// Generate order number automatically before saving
orderSchema.pre("save", async function (next) {
  if (!this.orderNumber) {
    const count = await this.constructor.countDocuments();
    this.orderNumber = `MM${(count + 1).toString().padStart(6, "0")}`;
    // This creates order numbers like: MM000001, MM000002, etc.
  }
  next();
});

module.exports = mongoose.model("Order", orderSchema);
