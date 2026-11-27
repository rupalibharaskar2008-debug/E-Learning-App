const express = require("express");

const router = express.Router();

const {
  createUser,
  loginUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// CREATE USER
router.post("/", createUser);


// LOGIN USER
router.post("/login", loginUser);

// GET ALL USERS
router.get("/", getUsers);

// GET USER BY ID
router.get("/:id", getUserById);

// UPDATE USER
router.put("/:id", updateUser);

// DELETE USER
router.delete("/:id", deleteUser);

module.exports = router;