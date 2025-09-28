const express = require("express");
const Cook = require("../models/Cook");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// GET NEARBY COOKS - GET /api/cooks/nearby
router.get("/nearby", async (req, res) => {
  try {
    const cooks = await Cook.find({ isActive: true })
      .populate("userId", "firstName lastName profileImage location")
      .limit(20)
      .sort({ averageRating: -1 });

    const cooksList = cooks.map((cook) => ({
      _id: cook._id,
      businessName: cook.businessName,
      description: cook.description,
      specialties: cook.specialties,
      averageRating: cook.averageRating,
      totalOrders: cook.totalOrders,
      averagePrepTime: cook.averagePrepTime,
      profileImage: cook.userId?.profileImage,
      isVerified: cook.isVerified,
      distance: Math.round((Math.random() * 10 + 1) * 10) / 10,
    }));

    res.json({
      message: `Found ${cooksList.length} local cooks`,
      cooks: cooksList,
    });
  } catch (error) {
    console.error("Get nearby cooks error:", error);
    res.status(500).json({
      message: "Server error fetching cooks",
    });
  }
});

// GET SINGLE COOK - GET /api/cooks/:id
router.get("/:id", async (req, res) => {
  try {
    const cook = await Cook.findById(req.params.id).populate(
      "userId",
      "firstName lastName profileImage location"
    );

    if (!cook) {
      return res.status(404).json({ message: "Cook not found" });
    }

    res.json({ cook });
  } catch (error) {
    console.error("Get cook error:", error);
    res.status(500).json({ message: "Server error fetching cook" });
  }
});

// CREATE COOK PROFILE - POST /api/cooks (protected)
router.post("/", auth, async (req, res) => {
  try {
    const {
      businessName,
      description,
      specialties,
      certifications,
      serviceRadius,
      averagePrepTime,
    } = req.body;

    // Check if user already has a cook profile
    const existingCook = await Cook.findOne({ userId: req.user.id });
    if (existingCook) {
      return res.status(400).json({ message: "Cook profile already exists" });
    }

    const cook = new Cook({
      userId: req.user.id,
      businessName,
      description,
      specialties,
      certifications,
      serviceRadius,
      averagePrepTime,
      isActive: true,
      isVerified: false,
    });

    await cook.save();

    res.status(201).json({
      message: "Cook profile created successfully",
      cook,
    });
  } catch (error) {
    console.error("Create cook error:", error);
    res.status(500).json({ message: "Server error creating cook profile" });
  }
});

// UPDATE COOK PROFILE - PUT /api/cooks/:id (protected)
router.put("/:id", auth, async (req, res) => {
  try {
    const cook = await Cook.findById(req.params.id);

    if (!cook) {
      return res.status(404).json({ message: "Cook not found" });
    }

    // Check if user owns this cook profile
    if (cook.userId.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this profile" });
    }

    const updatedCook = await Cook.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      message: "Cook profile updated successfully",
      cook: updatedCook,
    });
  } catch (error) {
    console.error("Update cook error:", error);
    res.status(500).json({ message: "Server error updating cook profile" });
  }
});

// DELETE COOK PROFILE - DELETE /api/cooks/:id (protected)
router.delete("/:id", auth, async (req, res) => {
  try {
    const cook = await Cook.findById(req.params.id);

    if (!cook) {
      return res.status(404).json({ message: "Cook not found" });
    }

    // Check if user owns this cook profile
    if (cook.userId.toString() !== req.user.id) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this profile" });
    }

    await Cook.findByIdAndDelete(req.params.id);

    res.json({
      message: "Cook profile deleted successfully",
    });
  } catch (error) {
    console.error("Delete cook error:", error);
    res.status(500).json({ message: "Server error deleting cook profile" });
  }
});

module.exports = router;
