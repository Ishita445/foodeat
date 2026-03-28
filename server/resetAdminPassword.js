require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/foodeat";

mongoose.connect(MONGO_URI).then(async () => {
  const email = "admin@foodeat.com";
  let user = await User.findOne({ email });

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash("admin123", salt);

  if (user) {
    user.password = hashedPassword;
    user.role = "admin";
    await user.save();
    console.log(`✅ Updated existing user ${email}`);
  } else {
    user = new User({
      name: "Admin User",
      email: email,
      password: hashedPassword,
      role: "admin"
    });
    await user.save();
    console.log(`✅ Created new admin user ${email}`);
  }
  process.exit();
}).catch(err => {
  console.error("❌ Error:", err);
  process.exit(1);
});
