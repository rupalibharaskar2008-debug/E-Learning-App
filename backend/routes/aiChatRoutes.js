const express = require("express");

console.log("🔥 AI CHAT ROUTE FILE LOADED");

const router = express.Router();

// =====================================
// TEST ROUTE
// =====================================

router.get("/test", (req, res) => {
  res.status(200).json({
    message: "AI Chat Route is working!",
  });
});

// =====================================
// LEARNHUB AI ANSWER FUNCTION
// =====================================

function getAnswer(message) {
  const question = message.toLowerCase().trim();

  // ===================================
  // REACT
  // ===================================

  if (question.includes("react")) {
    return (
      "React is a JavaScript library used for building " +
      "interactive and reusable user interfaces. " +
      "It uses components to create modern web applications."
    );
  }

  // ===================================
  // JAVASCRIPT
  // ===================================

  if (question.includes("javascript")) {
    return (
      "JavaScript is a programming language used to create " +
      "interactive and dynamic web applications."
    );
  }

  // ===================================
  // HTML
  // ===================================

  if (question.includes("html")) {
    return (
      "HTML stands for HyperText Markup Language. " +
      "It is used to create the structure of web pages."
    );
  }

  // ===================================
  // CSS
  // ===================================

  if (question.includes("css")) {
    return (
      "CSS stands for Cascading Style Sheets. " +
      "It is used to style and design web pages."
    );
  }

  // ===================================
  // NODE.JS
  // ===================================

  if (
    question.includes("node.js") ||
    question.includes("node js") ||
    question.includes("nodejs")
  ) {
    return (
      "Node.js is a JavaScript runtime that allows " +
      "JavaScript to run on the server side. " +
      "It is commonly used for backend development."
    );
  }

  // ===================================
  // MONGODB
  // ===================================

  if (
    question.includes("mongodb") ||
    question.includes("mongo db")
  ) {
    return (
      "MongoDB is a NoSQL database that stores data " +
      "in flexible document-based collections."
    );
  }

  // ===================================
  // EXPRESS.JS
  // ===================================

  if (
    question.includes("express") ||
    question.includes("express.js")
  ) {
    return (
      "Express.js is a lightweight Node.js framework " +
      "used to build web servers and REST APIs."
    );
  }

  // ===================================
  // MERN STACK
  // ===================================

  if (question.includes("mern")) {
    return (
      "MERN is a full-stack JavaScript technology stack " +
      "consisting of MongoDB, Express.js, React and Node.js."
    );
  }

  // ===================================
  // JSX
  // ===================================

  if (question.includes("jsx")) {
    return (
      "JSX stands for JavaScript XML. " +
      "It allows developers to write HTML-like syntax " +
      "inside JavaScript code."
    );
  }

  // ===================================
  // USESTATE
  // ===================================

  if (question.includes("usestate")) {
    return (
      "useState is a React Hook used to create and " +
      "manage state in functional components."
    );
  }

  // ===================================
  // COMPONENT
  // ===================================

  if (question.includes("component")) {
    return (
      "A React component is a reusable part of a user " +
      "interface. Components make React applications " +
      "easier to build and manage."
    );
  }

  // ===================================
  // API
  // ===================================

  if (question.includes("api")) {
    return (
      "API stands for Application Programming Interface. " +
      "It allows different software applications to " +
      "communicate with each other."
    );
  }

  // ===================================
  // REST API
  // ===================================

  if (
    question.includes("rest api") ||
    question.includes("restful api")
  ) {
    return (
      "A REST API allows applications to communicate " +
      "using HTTP methods such as GET, POST, PUT and DELETE."
    );
  }

  // ===================================
  // FRONTEND
  // ===================================

  if (question.includes("frontend")) {
    return (
      "Frontend development focuses on the part of a " +
      "website or application that users see and interact with. " +
      "HTML, CSS and JavaScript are commonly used."
    );
  }

  // ===================================
  // BACKEND
  // ===================================

  if (question.includes("backend")) {
    return (
      "Backend development handles server-side logic, " +
      "databases, APIs and application data. " +
      "Node.js and Express.js can be used for backend development."
    );
  }

  // ===================================
  // DATABASE
  // ===================================

  if (question.includes("database")) {
    return (
      "A database is used to store, organize and manage " +
      "data so that applications can access it when required."
    );
  }

  // ===================================
  // FULL STACK
  // ===================================

  if (question.includes("full stack")) {
    return (
      "Full-stack development involves both frontend and " +
      "backend development along with database integration."
    );
  }

  // ===================================
  // GENERAL LEARNHUB RESPONSE
  // ===================================

  return (
    "I am LearnHub AI, your educational assistant. " +
    "I can help you with React, JavaScript, HTML, CSS, " +
    "Node.js, Express.js, MongoDB, MERN Stack and Computer Science."
  );
}

// =====================================
// AI CHAT ROUTE
// =====================================

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    // ---------------------------------
    // CHECK EMPTY MESSAGE
    // ---------------------------------

    if (!message || !message.trim()) {
      return res.status(400).json({
        message: "Please enter a question",
      });
    }

    console.log("📩 User Question:", message);

    // ---------------------------------
    // GENERATE LEARNHUB AI ANSWER
    // ---------------------------------

    const answer = getAnswer(message);

    console.log("🤖 LearnHub AI Answer Sent");

    // ---------------------------------
    // SEND RESPONSE
    // ---------------------------------

    return res.status(200).json({
      answer: answer,
    });

  } catch (error) {
    console.log("🔥 AI CHAT ERROR:", error.message);

    // ---------------------------------
    // SAFE FALLBACK
    // ---------------------------------

    return res.status(200).json({
      answer:
        "I am LearnHub AI. I can help you with React, JavaScript, HTML, CSS, Node.js, MongoDB, MERN Stack and Computer Science.",
    });
  }
});

// =====================================
// EXPORT ROUTER
// =====================================

module.exports = router;