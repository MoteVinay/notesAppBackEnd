const mongoose = require("mongoose");
require("dotenv").config();

const mongoose = require("mongoose");
const seedDataBase = require("./seed");

async function connectDB() {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("MONGODB_URI is missing from environment variables");
    }

    await mongoose.connect(uri, {
      dbName: "notes_app",
    });

    console.log("✅ Mongoose connected to MongoDB Atlas!");

    await seedDataBase();

  } catch (err) {
    console.error("❌ Mongoose connection error:", err);
    throw err;
  }
}

module.exports = connectDB;
