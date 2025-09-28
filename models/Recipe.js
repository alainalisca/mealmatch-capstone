const mongoose = require("mongoose");

// This defines what a MEAL/RECIPE looks like
const recipeSchema = new mongoose.Schema(
  {
    // Basic Info
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: String,
    images: [String], // Array of image URLs

    // Which cook made this
    cookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cook",
      required: true,
    },

    // Nutrition Information (simplified)
    nutrition: {
      calories: Number,
      protein: Number, // grams
      carbohydrates: Number, // grams
      fat: Number, // grams
    },

    // Serving Info
    servingsPerContainer: { type: Number, default: 1 },

    // Categories and Tags
    dietaryTags: [String], // ['vegetarian', 'gluten_free', 'vegan', etc.]
    mealType: [String], // ['breakfast', 'lunch', 'dinner', 'snack']

    // Pricing
    basePrice: {
      type: Number,
      required: true,
      min: 0,
    },

    // Availability
    isAvailable: { type: Boolean, default: true },

    // Preparation
    prepTime: Number, // minutes to prepare

    // Reviews
    averageRating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Recipe", recipeSchema);
