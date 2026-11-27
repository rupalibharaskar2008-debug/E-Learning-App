
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { darkMode } = useContext(ThemeContext);

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  // Enrollment states
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrollMessage, setEnrollMessage] = useState("");
  const [enrolling, setEnrolling] = useState(false);

  // =========================
  // FETCH COURSE
  // =========================
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/courses/${id}`
        );

        setCourse(response.data);
      } catch (error) {
        console.log("Error fetching course:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  // =========================
  // ENROLL COURSE
  // =========================
  const handleEnroll = async () => {
    // Check login
    const isLoggedIn =
      localStorage.getItem("userLoggedIn") === "true";

    // User not logged in
    if (!isLoggedIn) {
      localStorage.setItem("selectedCourseId", id);

      navigate("/login");

      return;
    }

    // Get user data
    const userData = localStorage.getItem("user");

    if (!userData) {
      localStorage.removeItem("userLoggedIn");

      navigate("/login");

      return;
    }

    let user;

    try {
      user = JSON.parse(userData);
    } catch (error) {
      console.log("User data error:", error);

      localStorage.removeItem("user");
      localStorage.removeItem("userLoggedIn");

      navigate("/login");

      return;
    }

    // Check User ID
    if (!user._id) {
      localStorage.removeItem("userLoggedIn");
      localStorage.removeItem("user");

      navigate("/login");

      return;
    }

    // =========================
    // IF ALREADY ENROLLED
    // =========================
    if (isEnrolled) {
      // Learning page can be connected here later
      navigate(`/courses/${id}/learn`);

      return;
    }

    try {
      setEnrolling(true);
      setEnrollMessage("");

      // Send enrollment request
      const response = await axios.post(
        "http://localhost:3000/api/enrollments",
        {
          userId: user._id,
          courseId: id,
        }
      );

      console.log(
        "Enrollment successful:",
        response.data
      );

      // Course enrolled
      setIsEnrolled(true);

      setEnrollMessage(
        "🎉 You have successfully enrolled in this course!"
      );

    } catch (error) {
      console.log("Enrollment error:", error);

      const errorMessage =
        error.response?.data?.message ||
        "Something went wrong while enrolling.";

      // =========================
      // ALREADY ENROLLED
      // =========================
      if (
        errorMessage
          .toLowerCase()
          .includes("already enrolled")
      ) {
        setIsEnrolled(true);

        setEnrollMessage(
          "✅ You are already enrolled in this course."
        );
      } else {
        setEnrollMessage(errorMessage);
      }
    } finally {
      setEnrolling(false);
    }
  };

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-semibold">
          Loading...
        </h2>
      </div>
    );
  }

  // =========================
  // COURSE NOT FOUND
  // =========================
  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-semibold text-red-500">
          Course not found
        </h2>
      </div>
    );
  }

  // =========================
  // COURSE DETAILS UI
  // =========================
  return (
    <div
      className={`min-h-screen py-12 px-6 ${
        darkMode
          ? "bg-gradient-to-br from-[#160320] via-[#22083a] to-[#05010d]"
          : "bg-gradient-to-br from-blue-50 via-white to-cyan-100"
      }`}
    >
      <div className="max-w-5xl mx-auto">

        {/* Course Image */}
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-80 object-cover rounded-2xl shadow-xl"
        />

        {/* Course Title */}
        <h1 className="text-5xl font-bold mt-8 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
          {course.title}
        </h1>

        {/* Description */}
        <p
          className={`text-lg leading-relaxed mt-6 ${
            darkMode
              ? "text-gray-300"
              : "text-gray-700"
          }`}
        >
          {course.description}
        </p>

        {/* Rating */}
        <p className="text-yellow-400 font-semibold text-lg mt-5">
          ⭐ {course.rating || 5}
        </p>

        {/* Price */}
        <p className="text-green-500 font-bold text-2xl mt-4">
          ₹ {course.price}
        </p>

        {/* Course Information */}
        <div className="mt-8 space-y-4 text-lg">

          {/* Instructor */}
          <p
            className={
              darkMode
                ? "text-purple-300"
                : "text-purple-700"
            }
          >
            👨‍🏫 Instructor: {course.instructor}
          </p>

          {/* Duration */}
          <p
            className={
              darkMode
                ? "text-blue-300"
                : "text-blue-700"
            }
          >
            ⏱️ Duration: {course.duration}
          </p>

          {/* Category */}
          <p
            className={
              darkMode
                ? "text-cyan-300"
                : "text-cyan-700"
            }
          >
            📂 Category: {course.category}
          </p>

        </div>

        {/* Enrollment Message */}
        {enrollMessage && (
          <div
            className={`mt-8 px-5 py-4 rounded-xl border ${
              isEnrolled
                ? "bg-green-500/10 border-green-400/30 text-green-400"
                : "bg-red-500/10 border-red-400/30 text-red-400"
            }`}
          >
            <p className="font-semibold">
              {enrollMessage}
            </p>
          </div>
        )}

        {/* Button */}
        <button
          onClick={handleEnroll}
          disabled={enrolling}
          className={`mt-10 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
            isEnrolled
              ? "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
              : "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          } ${
            enrolling
              ? "opacity-60 cursor-not-allowed"
              : "hover:scale-105"
          }`}
        >
          {enrolling
            ? "Enrolling..."
            : isEnrolled
            ? "Start Learning 🚀"
            : "Enroll Now"}
        </button>

      </div>
    </div>
  );
}

export default CourseDetails;