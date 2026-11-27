require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");

const createAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "elearning",
    });

    console.log("MongoDB Connected");

    // Hash admin password
    const hashedPassword = await bcrypt.hash(
      "Admin@123",
      10
    );

    // Create or update admin
    const admin = await User.findOneAndUpdate(
      { email: "admin@gmail.com" },
      {
        name: "Admin",
        email: "admin@gmail.com",
        password: hashedPassword,
        role: "admin",
      },
      {
        new: true,
        upsert: true,
      }
    );

    console.log(
      "Admin created/updated successfully!"
    );

    console.log("------------------------------");
    console.log("Email:", admin.email);
    console.log("Role:", admin.role);
    console.log("Password: Admin@123");
    console.log("------------------------------");

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.log(
      "Admin Creation Error:",
      error.message
    );

    process.exit(1);
  }
};

createAdmin();