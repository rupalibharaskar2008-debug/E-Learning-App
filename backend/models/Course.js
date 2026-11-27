const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    video: {
      type: String,
      required: true,
    },
  },
  { _id: true }
);


// 📝 Quiz Question Schema
const quizQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
    },

    options: {
      type: [String],
      required: true,
    },

    answer: {
      type: String,
      required: true,
    },
  },
  { _id: true }
);


const courseSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  instructor: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  duration: {
    type: String,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  image: {
    type: String,
    required: true,
  },

  rating: {
    type: Number,
    default: 5,
  },

  // 📚 Course Lessons
  lessons: [
    lessonSchema
  ],

  // 📝 Course Quiz
  quizQuestions: [
    quizQuestionSchema
  ],

});


module.exports = mongoose.model("Course", courseSchema);