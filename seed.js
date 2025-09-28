require('dotenv').config();
const mongoose = require('mongoose');
const Cook = require('./models/Cook');
const Recipe = require('./models/Recipe');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Cook.deleteMany({});
    await Recipe.deleteMany({});
    console.log('Cleared existing data');

    // Create sample cooks
    const cooks = await Cook.create([
      {
        userId: new mongoose.Types.ObjectId(),
        businessName: "Sarah's Healthy Kitchen",
        bio: "Specializing in high-protein, low-carb meals for athletes",
        cuisine: ["American", "Mediterranean"],
        location: {
          address: "123 Main St",
          city: "San Francisco",
          state: "CA",
          zipCode: "94102"
        },
        averageRating: 4.8,
        totalOrders: 156,
        responseTime: 30,
        minimumOrder: 25,
        deliveryRadius: 5
      },
      {
        userId: new mongoose.Types.ObjectId(),
        businessName: "Mike's Meal Prep Co",
        bio: "Former bodybuilder creating balanced macro-friendly meals",
        cuisine: ["American", "Asian"],
        location: {
          address: "456 Oak Ave",
          city: "San Francisco",
          state: "CA",
          zipCode: "94103"
        },
        averageRating: 4.9,
        totalOrders: 243,
        responseTime: 45,
        minimumOrder: 30,
        deliveryRadius: 8
      },
      {
        userId: new mongoose.Types.ObjectId(),
        businessName: "Green Garden Meals",
        bio: "Plant-based nutrition for optimal health",
        cuisine: ["Vegan", "Mediterranean"],
        location: {
          address: "789 Elm St",
          city: "San Francisco",
          state: "CA",
          zipCode: "94104"
        },
        averageRating: 4.7,
        totalOrders: 189,
        responseTime: 35,
        minimumOrder: 20,
        deliveryRadius: 6
      }
    ]);
    console.log('Created cooks:', cooks.length);

    // Create sample recipes
    const recipes = await Recipe.create([
      {
        cookId: cooks[0]._id,
        name: "Grilled Chicken Power Bowl",
        description: "High-protein bowl with grilled chicken and quinoa",
        mealType: "lunch",
        basePrice: 12.99,
        prepTime: 25,
        nutrition: {
          calories: 480,
          protein: 42,
          carbs: 35,
          fat: 15,
          fiber: 8
        },
        dietaryTags: ["high-protein", "gluten-free"],
        servingsPerContainer: 1,
        isAvailable: true
      },
      {
        cookId: cooks[1]._id,
        name: "Bodybuilder Beef & Rice",
        description: "Lean ground beef with jasmine rice",
        mealType: "lunch",
        basePrice: 13.99,
        prepTime: 20,
        nutrition: {
          calories: 550,
          protein: 45,
          carbs: 48,
          fat: 18,
          fiber: 5
        },
        dietaryTags: ["high-protein", "muscle-building"],
        servingsPerContainer: 1,
        isAvailable: true
      },
      {
        cookId: cooks[2]._id,
        name: "Protein Buddha Bowl",
        description: "Tofu, chickpeas, quinoa with tahini",
        mealType: "lunch",
        basePrice: 11.99,
        prepTime: 25,
        nutrition: {
          calories: 480,
          protein: 28,
          carbs: 52,
          fat: 20,
          fiber: 12
        },
        dietaryTags: ["vegan", "plant-based"],
        servingsPerContainer: 1,
        isAvailable: true
      }
    ]);
    console.log('Created recipes:', recipes.length);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
