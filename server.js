const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();

// Import database connection
const connectDB = require("./config/database");

// Import routes
const authRoutes = require("./routes/auth");
const cookRoutes = require("./routes/cooks");
const recipeRoutes = require("./routes/recipes");
const orderRoutes = require("./routes/orders");

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "MealMatch Backend is fully operational!",
    timestamp: new Date().toISOString(),
    availableRoutes: [
      "POST /api/auth/register",
      "POST /api/auth/login",
      "GET /api/auth/me",
      "GET /api/cooks/nearby",
      "GET /api/cooks/:id",
      "POST /api/cooks",
      "GET /api/recipes",
      "GET /api/recipes/cook/:cookId",
      "GET /api/recipes/:id",
      "POST /api/recipes",
      "POST /api/orders",
      "GET /api/orders/user",
      "GET /api/orders/:id",
      "PATCH /api/orders/:id/status",
    ],
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/cooks", cookRoutes);
app.use("/api/recipes", recipeRoutes);
app.use("/api/orders", orderRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Something went wrong!",
    error:
      process.env.NODE_ENV === "development"
        ? err.message
        : "Internal server error",
  });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
});

module.exports = app;
