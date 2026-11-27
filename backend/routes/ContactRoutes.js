const express = require("express");

const router = express.Router();

const {
  createContact,
} = require("../controllers/contactController");

// CREATE CONTACT MESSAGE
router.post("/", createContact);

module.exports = router;