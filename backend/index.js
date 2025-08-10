const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log(`✅ Connected to MongoDB Database`);
  } catch (err) {
    console.error("❌ ERROR connecting to DB", err);
  }
};

module.exports = connectDB;
