// src/config/db.js
const mongoose = require("mongoose");
const env = require("./env");

async function connectDB() {
  mongoose.set("strictQuery", true);

  await mongoose.connect(env.MONGO_URI, {
    // các option mới đa phần không cần, mongoose tự handle
  });

  console.log("✅ MongoDB connected");
}

module.exports = connectDB;
