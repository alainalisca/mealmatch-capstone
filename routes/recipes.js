const express = require("express");
const Recipe = require("../models/Recipe");
const auth = require("../middleware/auth");
const router = express.Router();

// GET ALL RECIPES - GET /api/recipes
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find({ isAvailable: true })
      .populate("cookId", "businessName averageRating")
      .limit(50);

    res.json({
      message: `Found ${recipes.length} recipes`,
      recipes,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error fetching recipes" });
  }
});

// GET SINGLE RECIPE - GET /api/recipes/:id
router.get("/:id", async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate(
      "cookId",
      "businessName averageRating"
    );

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    res.json({ recipe });
  } catch (error) {
    res.status(500).json({ message: "Server error fetching recipe" });
  }
});

// CREATE RECIPE - POST /api/recipes (protected)
router.post("/", auth, async (req, res) => {
  try {
    const {
      name,
      description,
      cookId,
      basePrice,
      prepTime,
      nutrition,
      dietaryTags,
      mealType,
      servingsPerContainer,
    } = req.body;

    const recipe = new Recipe({
      name,
      description,
      cookId,
      basePrice,
      prepTime,
      nutrition,
      dietaryTags,
      mealType,
      servingsPerContainer,
      isAvailable: true,
    });

    await recipe.save();

    res.status(201).json({
      message: "Recipe created successfully",
      recipe,
    });
  } catch (error) {
    console.error("Create recipe error:", error);
    res.status(500).json({ message: "Server error creating recipe" });
  }
});

// UPDATE RECIPE - PUT /api/recipes/:id (protected)
router.put("/:id", auth, async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    res.json({
      message: "Recipe updated successfully",
      recipe,
    });
  } catch (error) {
    console.error("Update recipe error:", error);
    res.status(500).json({ message: "Server error updating recipe" });
  }
});

// DELETE RECIPE - DELETE /api/recipes/:id (protected)
router.delete("/:id", auth, async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    res.json({
      message: "Recipe deleted successfully",
    });
  } catch (error) {
    console.error("Delete recipe error:", error);
    res.status(500).json({ message: "Server error deleting recipe" });
  }
});

module.exports = router;
