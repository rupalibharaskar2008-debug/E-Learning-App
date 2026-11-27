
const User = require("../models/User");
const bcrypt = require("bcrypt");

console.log("ADMIN CONTROLLER LOADED");

// ========================================
// Admin Login
// ========================================
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check email and password
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    console.log("LOGIN EMAIL:", email);

    // Find admin user
    const admin = await User.findOne({
      email: email.toLowerCase().trim(),
      role: "admin",
    });

    console.log(
      "ADMIN FOUND:",
      admin ? "YES" : "NO"
    );

    // Admin not found
    if (!admin) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Check password
    const isPasswordCorrect = await bcrypt.compare(
      password,
      admin.password
    );

    console.log(
      "PASSWORD MATCH:",
      isPasswordCorrect
    );

    // Wrong password
    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Login successful
    return res.status(200).json({
      message: "Admin login successful",

      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });

  } catch (error) {
    console.log(
      "Admin Login Error:",
      error.message
    );

    return res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = {
  adminLogin,
};