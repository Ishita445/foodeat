require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/foodeat";
const email = process.argv[2];

if (!email) {
  console.log("Usage: node server/makeAdmin.js <email>");
  process.exit(1);
}

mongoose.connect(MONGO_URI).then(async () => {
  const user = await User.findOne({ email });
  if (user) {
    user.role = "admin";
    await user.save();
    console.log(`✅ ${email} is now an admin.`);
  } else {
    console.log(`❌ User with email ${email} not found.`);
  }
  process.exit();
}).catch(err => {
  console.error("❌ MongoDB connection error:", err);
  process.exit(1);
});
