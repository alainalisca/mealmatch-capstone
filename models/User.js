const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// This defines what a USER looks like in our database
const userSchema = new mongoose.Schema(
  {
    // Required information
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    // Optional information
    phone: String,
    profileImage: String,

    // Location (for finding nearby cooks)
    location: {
      type: { type: String, enum: ["Point"], default: "Point" },
      coordinates: [Number], // [longitude, latitude]
      address: String,
      city: String,
      state: String,
      zipCode: String,
    },

    // User preferences
    dietaryRestrictions: [String], // ['vegetarian', 'gluten_free', etc.]

    // Account status
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

// Index for location-based searches (finding nearby cooks)
userSchema.index({ location: "2dsphere" });

// Hash password before saving to database
userSchema.pre("save", async function (next) {
  // Only hash if password was modified
  if (!this.isModified("password")) return next();

  // Hash the password with bcrypt
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Method to check if entered password is correct
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Export the model
module.exports = mongoose.model("User", userSchema);
