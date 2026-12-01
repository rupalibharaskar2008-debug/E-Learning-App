
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// =========================
// MIDDLEWARE
// =========================

app.use(cors());
app.use(express.json());

// =========================
// SERVE UPLOADED VIDEOS
// =========================

app.use("/uploads", express.static("uploads"));

// =========================
// DATABASE CONNECTION
// =========================

connectDB();

// =========================
// COURSE ROUTES
// =========================

const courseRoutes = require("./routes/courseRoutes");
app.use("/api/courses", courseRoutes);

// =========================
// USER ROUTES
// =========================

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

// =========================
// CONTACT ROUTES
// =========================

const ContactRoutes = require("./routes/ContactRoutes");
app.use("/api/contacts", ContactRoutes);

// =========================
// ENROLLMENT ROUTES
// =========================

const enrollmentRoutes = require("./routes/enrollmentRoutes");
app.use("/api/enrollments", enrollmentRoutes);

// =========================
// ADMIN ROUTES
// =========================

const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);

// =========================
// AI CHAT ROUTES
// =========================

const aiChatRoutes = require("./routes/aiChatRoutes");
app.use("/api/ai-chat", aiChatRoutes);

// =========================
// AI DIRECT TEST ROUTE
// =========================

app.get("/api/ai-chat-direct-test", (req, res) => {
  res.json({
    message: "Direct AI route is working!",
  });
});

// =========================
// HOME ROUTE
// =========================

app.get("/", (req, res) => {
  res.send("E-Learning Backend Server is Running");
});

// =========================
// SERVER
// =========================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});