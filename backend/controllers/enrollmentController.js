const Enrollment = require("../models/Enrollment");

const enrollCourse = async (req, res) => {
  try {
    console.log("ENROLLMENT ROUTE HIT");
    console.log("BODY:", req.body);

    const { userId, courseId } = req.body;

    if (!userId || !courseId) {
      return res.status(400).json({
        message: "User ID and Course ID are required",
      });
    }

    const existingEnrollment = await Enrollment.findOne({
      user: userId,
      course: courseId,
    });

    if (existingEnrollment) {
      return res.status(409).json({
        message: "You are already enrolled in this course",
      });
    }

    const enrollment = await Enrollment.create({
      user: userId,
      course: courseId,
    });

    console.log("ENROLLMENT CREATED:", enrollment);

    res.status(201).json({
      message: "Course enrolled successfully",
      enrollment,
    });
  } catch (error) {
    console.log("ENROLLMENT ERROR:", error.message);

    res.status(500).json({
      message: "Error enrolling in course",
      error: error.message,
    });
  }
};

module.exports = {
  enrollCourse,
};