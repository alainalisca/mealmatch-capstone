const mongoose = require("mongoose");

// This defines what a COOK profile looks like
const cookSchema = new mongoose.Schema(
  {
    // Link to the user account
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Business Information
    businessName: {
      type: String,
      required: true,
      trim: true,
    },
    description: String,
    specialties: [String], // ['Italian', 'Vegan', 'Healthy', etc.]

    // Service Details
    serviceRadius: { type: Number, default: 10 }, // kilometers they deliver to
    averageRating: { type: Number, default: 0, min: 0, max: 5 },
    totalOrders: { type: Number, default: 0 },

    // Timing
    averagePrepTime: { type: Number, default: 60 }, // minutes

    // Status
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Cook", cookSchema);
