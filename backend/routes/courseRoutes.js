
const express = require("express");
const multer = require("multer");
const path = require("path");
const Course = require("../models/Course");

const router = express.Router();

// =========================
// MULTER - Video Upload Setup
// =========================

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const upload = multer({
  storage: storage,
});

// =========================
// GET - Get all courses
// =========================

router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();

    res.status(200).json({
      message: "Courses fetched successfully",
      courses: courses,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch courses",
      error: error.message,
    });
  }
});

// =========================
// GET - Get single course
// =========================

router.get("/:id", async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch course",
      error: error.message,
    });
  }
});

// =========================
// POST - Add new course
// =========================

router.post(
  "/",
  upload.array("lessonVideos", 20),
  async (req, res) => {
    try {
      let lessons = [];

      // Lessons JSON मधून घेणे
      if (req.body.lessons) {
        lessons = JSON.parse(req.body.lessons);
      }

      // Videos lessons मध्ये add करणे
      if (req.files && req.files.length > 0) {
        lessons = lessons.map((lesson, index) => ({
          title: lesson.title,
          video: req.files[index]
            ? `/uploads/${req.files[index].filename}`
            : "",
        }));
      }

      const course = new Course({
        title: req.body.title,
        description: req.body.description,
        instructor: req.body.instructor,
        category: req.body.category,
        duration: req.body.duration,
        price: Number(req.body.price),
        image: req.body.image,
        lessons: lessons,
      });

      const savedCourse = await course.save();

      res.status(201).json({
        message: "Course added successfully",
        course: savedCourse,
      });
    } catch (error) {
      console.log("Course upload error:", error);

      res.status(500).json({
        message: "Failed to add course",
        error: error.message,
      });
    }
  }
);

// =========================
// PUT - Replace course
// =========================

router.put("/:id", async (req, res) => {
  try {
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
        overwrite: true,
      }
    );

    if (!updatedCourse) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    res.status(200).json({
      message: "Course replaced successfully",
      course: updatedCourse,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to replace course",
      error: error.message,
    });
  }
});

// =========================
// PATCH - Update course + videos
// =========================

router.patch(
  "/:id",
  upload.array("lessonVideos", 20),
  async (req, res) => {
    try {
      const course = await Course.findById(req.params.id);

      if (!course) {
        return res.status(404).json({
          message: "Course not found",
        });
      }

      let lessons = [];

      // Lessons frontend कडून JSON string म्हणून येतील
      if (req.body.lessons) {
        lessons = JSON.parse(req.body.lessons);
      }

      let fileIndex = 0;

      // नवीन videos add करणे
      lessons = lessons.map((lesson) => {
        // Existing video असेल तर तोच ठेवायचा
        if (lesson.video) {
          return {
            title: lesson.title,
            video: lesson.video,
          };
        }

        // New video upload झाला असेल तर त्याचा path save करायचा
        if (req.files && req.files[fileIndex]) {
          const updatedLesson = {
            title: lesson.title,
            video: `/uploads/${req.files[fileIndex].filename}`,
          };

          fileIndex++;

          return updatedLesson;
        }

        return {
          title: lesson.title,
          video: "",
        };
      });

      // Course details update
      course.title = req.body.title;
      course.description = req.body.description;
      course.instructor = req.body.instructor;
      course.category = req.body.category;
      course.duration = req.body.duration;
      course.price = Number(req.body.price);
      course.image = req.body.image;

      // Lessons update
      course.lessons = lessons;

      const updatedCourse = await course.save();

      res.status(200).json({
        message: "Course updated successfully",
        course: updatedCourse,
      });
    } catch (error) {
      console.log("Course update error:", error);

      res.status(500).json({
        message: "Failed to update course",
        error: error.message,
      });
    }
  }
);

// =========================
// DELETE - Delete course
// =========================

router.delete("/:id", async (req, res) => {
  try {
    const deletedCourse =
      await Course.findByIdAndDelete(req.params.id);

    if (!deletedCourse) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    res.status(200).json({
      message: "Course deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete course",
      error: error.message,
    });
  }
});

module.exports = router;