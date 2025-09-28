const mongoose = require("mongoose");

// This function connects to MongoDB database
const connectDB = async () => {
  try {
    // Connect to MongoDB (locally installed or online)
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ Database connection error:", error.message);
    process.exit(1); // Stop the app if database fails
  }
};

module.exports = connectDB;

