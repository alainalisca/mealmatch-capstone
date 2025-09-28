const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/User");
const Cook = require("./models/Cook");
const Recipe = require("./models/Recipe");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB Connected for sample data");
  } catch (error) {
    console.error("❌ Database connection error:", error.message);
    process.exit(1);
  }
};

const addSampleData = async () => {
  try {
    console.log("🔄 Adding sample data...");

    // Clear existing sample data (keep your registered users)
    await Cook.deleteMany({});
    await Recipe.deleteMany({});
    console.log("🧹 Cleared existing cook and recipe data");

    // Create sample users (who will become cooks)
    const sampleUsers = await User.create([
      {
        firstName: "Maria",
        lastName: "Rodriguez",
        email: "maria.rodriguez@mealmatch.com",
        password: "password123",
        phone: "555-0101",
        location: {
          coordinates: [-74.006, 40.7128],
          address: "123 Main St",
          city: "New York",
          state: "NY",
          zipCode: "10001",
        },
      },
      {
        firstName: "Giuseppe",
        lastName: "Italiano",
        email: "giuseppe.italiano@mealmatch.com",
        password: "password123",
        phone: "555-0102",
        location: {
          coordinates: [-74.007, 40.7129],
          address: "456 Oak Ave",
          city: "New York",
          state: "NY",
          zipCode: "10002",
        },
      },
      {
        firstName: "Sarah",
        lastName: "Chen",
        email: "sarah.chen@mealmatch.com",
        password: "password123",
        phone: "555-0103",
        location: {
          coordinates: [-74.008, 40.713],
          address: "789 Pine St",
          city: "New York",
          state: "NY",
          zipCode: "10003",
        },
      },
      {
        firstName: "Kenji",
        lastName: "Tanaka",
        email: "kenji.tanaka@mealmatch.com",
        password: "password123",
        phone: "555-0104",
        location: {
          coordinates: [-74.009, 40.7131],
          address: "321 Elm Dr",
          city: "New York",
          state: "NY",
          zipCode: "10004",
        },
      },
      {
        firstName: "Bobby",
        lastName: "Johnson",
        email: "bobby.johnson@mealmatch.com",
        password: "password123",
        phone: "555-0105",
        location: {
          coordinates: [-74.01, 40.7132],
          address: "654 Maple Ave",
          city: "New York",
          state: "NY",
          zipCode: "10005",
        },
      },
    ]);

    console.log(`✅ Created ${sampleUsers.length} sample users`);

    // Create cook profiles
    const cooks = await Cook.create([
      {
        userId: sampleUsers[0]._id,
        businessName: "Maria's Authentic Mexican Kitchen",
        description:
          "Traditional Mexican cuisine made with love and recipes passed down through three generations. Fresh ingredients, authentic flavors, and healthy options available.",
        specialties: ["Mexican", "Authentic", "Spicy", "Traditional"],
        averageRating: 4.8,
        totalOrders: 156,
        averagePrepTime: 45,
        serviceRadius: 8,
        isVerified: true,
      },
      {
        userId: sampleUsers[1]._id,
        businessName: "Giuseppe's Italian Bistro",
        description:
          "Fresh handmade pasta and traditional Italian dishes using ingredients imported directly from Italy. Family recipes from Tuscany.",
        specialties: ["Italian", "Pasta", "Traditional", "European"],
        averageRating: 4.6,
        totalOrders: 89,
        averagePrepTime: 60,
        serviceRadius: 12,
        isVerified: true,
      },
      {
        userId: sampleUsers[2]._id,
        businessName: "Sarah's Clean Eats",
        description:
          "Nutritious, balanced meals perfect for your fitness goals. All organic, locally-sourced ingredients. Macro-friendly options available.",
        specialties: ["Healthy", "Organic", "Fitness", "Macro-Friendly"],
        averageRating: 4.9,
        totalOrders: 234,
        averagePrepTime: 30,
        serviceRadius: 15,
        isVerified: true,
      },
      {
        userId: sampleUsers[3]._id,
        businessName: "Kenji's Modern Asian Fusion",
        description:
          "Contemporary Asian fusion cuisine blending Japanese, Korean, and Thai flavors with modern cooking techniques.",
        specialties: ["Asian", "Fusion", "Japanese", "Korean", "Modern"],
        averageRating: 4.7,
        totalOrders: 67,
        averagePrepTime: 50,
        serviceRadius: 10,
        isVerified: true,
      },
      {
        userId: sampleUsers[4]._id,
        businessName: "Bobby's Comfort Kitchen",
        description:
          "Classic American comfort food with a healthy twist. Hearty, satisfying meals that remind you of home.",
        specialties: ["American", "Comfort Food", "Hearty", "Classic"],
        averageRating: 4.5,
        totalOrders: 123,
        averagePrepTime: 40,
        serviceRadius: 7,
        isVerified: true,
      },
    ]);

    console.log(`✅ Created ${cooks.length} cook profiles`);

    // Create sample recipes
    const recipes = await Recipe.create([
      // Maria's Mexican recipes
      {
        name: "Chicken Tacos (3-pack)",
        description:
          "Three soft corn tortillas filled with seasoned grilled chicken, fresh pico de gallo, cilantro, and lime. Served with salsa verde.",
        cookId: cooks[0]._id,
        nutrition: { calories: 450, protein: 35, carbohydrates: 30, fat: 18 },
        servingsPerContainer: 1,
        dietaryTags: ["gluten_free"],
        mealType: ["lunch", "dinner"],
        basePrice: 12.99,
        prepTime: 20,
        averageRating: 4.8,
        reviewCount: 23,
      },
      {
        name: "Beef Burrito Bowl",
        description:
          "Seasoned ground beef over cilantro-lime rice with black beans, corn salsa, guacamole, and shredded cheese.",
        cookId: cooks[0]._id,
        nutrition: { calories: 520, protein: 28, carbohydrates: 45, fat: 22 },
        servingsPerContainer: 1,
        dietaryTags: ["gluten_free"],
        mealType: ["lunch", "dinner"],
        basePrice: 14.99,
        prepTime: 25,
        averageRating: 4.6,
        reviewCount: 18,
      },
      {
        name: "Vegetarian Quesadillas",
        description:
          "Flour tortillas filled with cheese, sautéed peppers, onions, and black beans. Served with sour cream and guacamole.",
        cookId: cooks[0]._id,
        nutrition: { calories: 420, protein: 18, carbohydrates: 38, fat: 24 },
        servingsPerContainer: 1,
        dietaryTags: ["vegetarian"],
        mealType: ["lunch", "dinner", "snack"],
        basePrice: 11.99,
        prepTime: 15,
        averageRating: 4.4,
        reviewCount: 12,
      },

      // Giuseppe's Italian recipes
      {
        name: "Spaghetti Carbonara",
        description:
          "Classic Roman pasta with eggs, pecorino Romano cheese, pancetta, and freshly cracked black pepper. Authentic Italian recipe.",
        cookId: cooks[1]._id,
        nutrition: { calories: 580, protein: 24, carbohydrates: 65, fat: 26 },
        servingsPerContainer: 1,
        dietaryTags: [],
        mealType: ["lunch", "dinner"],
        basePrice: 16.99,
        prepTime: 30,
        averageRating: 4.9,
        reviewCount: 31,
      },
      {
        name: "Margherita Pizza (Personal)",
        description:
          "Traditional Neapolitan pizza with San Marzano tomatoes, fresh mozzarella di bufala, basil, and extra virgin olive oil.",
        cookId: cooks[1]._id,
        nutrition: { calories: 680, protein: 28, carbohydrates: 78, fat: 24 },
        servingsPerContainer: 1,
        dietaryTags: ["vegetarian"],
        mealType: ["lunch", "dinner"],
        basePrice: 18.99,
        prepTime: 40,
        averageRating: 4.7,
        reviewCount: 26,
      },
      {
        name: "Chicken Parmigiana",
        description:
          "Breaded chicken breast topped with marinara sauce and melted mozzarella, served over spaghetti.",
        cookId: cooks[1]._id,
        nutrition: { calories: 720, protein: 42, carbohydrates: 58, fat: 28 },
        servingsPerContainer: 1,
        dietaryTags: [],
        mealType: ["lunch", "dinner"],
        basePrice: 19.99,
        prepTime: 45,
        averageRating: 4.5,
        reviewCount: 19,
      },

      // Sarah's Healthy recipes
      {
        name: "Quinoa Power Bowl",
        description:
          "Protein-packed quinoa with roasted sweet potato, grilled chicken, avocado, chickpeas, and tahini dressing.",
        cookId: cooks[2]._id,
        nutrition: { calories: 420, protein: 32, carbohydrates: 38, fat: 16 },
        servingsPerContainer: 1,
        dietaryTags: ["gluten_free", "high_protein"],
        mealType: ["lunch", "dinner", "post_workout"],
        basePrice: 13.99,
        prepTime: 25,
        averageRating: 4.8,
        reviewCount: 42,
      },
      {
        name: "Green Goddess Smoothie Bowl",
        description:
          "Spinach and mango smoothie bowl topped with granola, fresh berries, chia seeds, and coconut flakes.",
        cookId: cooks[2]._id,
        nutrition: { calories: 290, protein: 12, carbohydrates: 45, fat: 8 },
        servingsPerContainer: 1,
        dietaryTags: ["vegan", "gluten_free"],
        mealType: ["breakfast", "snack"],
        basePrice: 9.99,
        prepTime: 10,
        averageRating: 4.6,
        reviewCount: 28,
      },
      {
        name: "Grilled Salmon & Vegetables",
        description:
          "Atlantic salmon fillet with roasted broccoli, asparagus, and sweet potato. Seasoned with herbs and lemon.",
        cookId: cooks[2]._id,
        nutrition: { calories: 380, protein: 35, carbohydrates: 25, fat: 18 },
        servingsPerContainer: 1,
        dietaryTags: ["gluten_free", "high_protein", "keto"],
        mealType: ["lunch", "dinner"],
        basePrice: 17.99,
        prepTime: 35,
        averageRating: 4.9,
        reviewCount: 37,
      },

      // Kenji's Asian Fusion recipes
      {
        name: "Korean BBQ Bowl",
        description:
          "Marinated bulgogi beef over jasmine rice with kimchi, pickled vegetables, and spicy gochujang sauce.",
        cookId: cooks[3]._id,
        nutrition: { calories: 540, protein: 30, carbohydrates: 52, fat: 22 },
        servingsPerContainer: 1,
        dietaryTags: ["gluten_free"],
        mealType: ["lunch", "dinner"],
        basePrice: 15.99,
        prepTime: 40,
        averageRating: 4.7,
        reviewCount: 15,
      },
      {
        name: "Miso Ramen Bowl",
        description:
          "Rich miso broth with ramen noodles, soft-boiled egg, pork belly, green onions, and bamboo shoots.",
        cookId: cooks[3]._id,
        nutrition: { calories: 620, protein: 28, carbohydrates: 58, fat: 32 },
        servingsPerContainer: 1,
        dietaryTags: [],
        mealType: ["lunch", "dinner"],
        basePrice: 16.99,
        prepTime: 50,
        averageRating: 4.8,
        reviewCount: 22,
      },
      {
        name: "Thai Curry Chicken",
        description:
          "Coconut curry with tender chicken, bell peppers, bamboo shoots, and Thai basil over jasmine rice.",
        cookId: cooks[3]._id,
        nutrition: { calories: 480, protein: 26, carbohydrates: 44, fat: 24 },
        servingsPerContainer: 1,
        dietaryTags: ["gluten_free"],
        mealType: ["lunch", "dinner"],
        basePrice: 14.99,
        prepTime: 35,
        averageRating: 4.6,
        reviewCount: 18,
      },

      // Bobby's Comfort Food recipes
      {
        name: "Classic Burger & Sweet Potato Fries",
        description:
          "Grass-fed beef burger with lettuce, tomato, pickles, and special sauce. Served with baked sweet potato fries.",
        cookId: cooks[4]._id,
        nutrition: { calories: 580, protein: 32, carbohydrates: 48, fat: 28 },
        servingsPerContainer: 1,
        dietaryTags: [],
        mealType: ["lunch", "dinner"],
        basePrice: 16.99,
        prepTime: 35,
        averageRating: 4.4,
        reviewCount: 29,
      },
      {
        name: "BBQ Pulled Pork Mac & Cheese",
        description:
          "Slow-cooked pulled pork over creamy mac and cheese with a crispy breadcrumb topping.",
        cookId: cooks[4]._id,
        nutrition: { calories: 720, protein: 35, carbohydrates: 62, fat: 35 },
        servingsPerContainer: 1,
        dietaryTags: [],
        mealType: ["lunch", "dinner"],
        basePrice: 18.99,
        prepTime: 45,
        averageRating: 4.6,
        reviewCount: 33,
      },
      {
        name: "Chicken & Waffles",
        description:
          "Crispy fried chicken breast served over Belgian waffles with maple syrup and honey butter.",
        cookId: cooks[4]._id,
        nutrition: { calories: 650, protein: 38, carbohydrates: 55, fat: 30 },
        servingsPerContainer: 1,
        dietaryTags: [],
        mealType: ["breakfast", "lunch", "dinner"],
        basePrice: 17.99,
        prepTime: 40,
        averageRating: 4.3,
        reviewCount: 21,
      },
    ]);

    console.log(`✅ Created ${recipes.length} sample recipes`);

    console.log("\n🎉 Sample data added successfully!");
    console.log("\n📊 Summary:");
    console.log(`👥 Users: ${sampleUsers.length}`);
    console.log(`👨‍🍳 Cooks: ${cooks.length}`);
    console.log(`🍽️ Recipes: ${recipes.length}`);

    console.log("\n🍽️ Sample Cooks & Specialties:");
    cooks.forEach((cook) => {
      console.log(`• ${cook.businessName} - ${cook.specialties.join(", ")}`);
    });

    console.log("\n🧪 Test your API endpoints:");
    console.log("• GET http://localhost:5000/api/cooks/nearby");
    console.log("• GET http://localhost:5000/api/recipes");
    console.log("• GET http://localhost:5000/api/recipes?mealType=breakfast");
    console.log(
      "• GET http://localhost:5000/api/recipes?dietaryTags=vegetarian"
    );
  } catch (error) {
    console.error("❌ Error adding sample data:", error);
  } finally {
    mongoose.connection.close();
    console.log("\n✅ Database connection closed");
  }
};

connectDB().then(() => {
  addSampleData();
});
