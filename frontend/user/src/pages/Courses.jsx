import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

function Courses() {
  const { darkMode } = useContext(ThemeContext);

  const [courses, setCourses] = useState([]);
  const [showCourses, setShowCourses] = useState(true);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Check whether Smart Search was used
  const isSmartSearch =
    searchParams.get("search") === "smart";

  // =====================================================
  // FETCH COURSES
  // =====================================================

  const fetchCourses = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/courses"
      );

      const allCourses = response.data.courses || [];

      // =================================================
      // SMART SEARCH RESULTS
      // =================================================

      if (isSmartSearch) {
        const savedCourses =
          localStorage.getItem("matchedCourses");

        if (savedCourses) {
          const matchedCourses =
            JSON.parse(savedCourses);

          setCourses(matchedCourses);
        } else {
          setCourses([]);
        }
      }

      // =================================================
      // NORMAL COURSES PAGE
      // =================================================

      else {
        setCourses(allCourses);
      }

    } catch (error) {
      console.log(
        "Error fetching courses:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [isSmartSearch]);


  // =====================================================
  // ENROLL BUTTON
  // =====================================================

  const handleEnroll = (courseId) => {

    // Check login status
    const isLoggedIn =
      localStorage.getItem("userLoggedIn");

    // User already logged in
    if (isLoggedIn === "true") {

      navigate(`/courses/${courseId}`);

    }

    // User not logged in
    else {

      localStorage.setItem(
        "selectedCourseId",
        courseId
      );

      navigate("/login");
    }
  };


  // =====================================================
  // CLEAR SEARCH
  // =====================================================

  const clearSearch = () => {

    localStorage.removeItem("matchedCourses");
    localStorage.removeItem("courseSearchQuery");
    localStorage.removeItem("smartCourseSearch");

    navigate("/courses");
  };


  // Get searched course name
  const searchedQuery =
    localStorage.getItem("courseSearchQuery");


  return (
    <div
      className={`min-h-screen py-12 px-6 transition-all duration-300 ${
        darkMode
          ? "bg-gradient-to-br from-[#160320] via-[#22083a] to-[#05010d]"
          : "bg-gradient-to-br from-blue-50 via-white to-cyan-100"
      }`}
    >

      {/* =====================================================
          HEADING
      ===================================================== */}

      <h1
        className={`text-5xl font-bold text-center mb-4 ${
          darkMode
            ? "text-white"
            : "text-black"
        }`}
      >
        {isSmartSearch
          ? "Search Results"
          : "All Courses"}
      </h1>


      {/* =====================================================
          SEARCH RESULT MESSAGE
      ===================================================== */}

      {isSmartSearch && (
        <div className="text-center mb-8">

          <p
            className={
              darkMode
                ? "text-gray-300"
                : "text-gray-700"
            }
          >
            Showing results for{" "}
            <span className="font-bold text-purple-500">
              "{searchedQuery}"
            </span>
          </p>

          <button
            onClick={clearSearch}
            className="
              mt-4
              rounded-lg
              bg-gradient-to-r
              from-purple-600
              to-pink-600
              px-5
              py-2
              font-semibold
              text-white
              transition-all
              hover:scale-105
            "
          >
            Show All Courses
          </button>

        </div>
      )}


      {/* =====================================================
          SHOW / HIDE BUTTON
      ===================================================== */}

      {!isSmartSearch && (
        <div className="flex justify-center mb-10">

          <button
            onClick={() =>
              setShowCourses(!showCourses)
            }
            className="
              bg-gradient-to-r
              from-purple-600
              to-pink-600
              text-white
              px-6
              py-3
              rounded-lg
              font-semibold
              hover:from-purple-700
              hover:to-pink-700
              transition-all
              duration-300
            "
          >
            {showCourses
              ? "Hide Courses"
              : "Show Courses"}
          </button>

        </div>
      )}


      {/* =====================================================
          LOADING
      ===================================================== */}

      {loading && (
        <p
          className={`text-center text-lg ${
            darkMode
              ? "text-gray-300"
              : "text-gray-700"
          }`}
        >
          Loading courses...
        </p>
      )}


      {/* =====================================================
          NO COURSES
      ===================================================== */}

      {!loading &&
        courses.length === 0 && (
          <div className="text-center py-10">

            <p
              className={`text-lg ${
                darkMode
                  ? "text-gray-300"
                  : "text-gray-700"
              }`}
            >
              {isSmartSearch
                ? `No course found for "${searchedQuery}".`
                : "No courses available."}
            </p>

            {/* Show All Courses */}

            {isSmartSearch && (
              <button
                onClick={clearSearch}
                className="
                  mt-5
                  bg-purple-600
                  text-white
                  px-6
                  py-3
                  rounded-lg
                  font-semibold
                  hover:bg-purple-700
                "
              >
                View All Courses
              </button>
            )}

          </div>
        )}


      {/* =====================================================
          COURSE CARDS
      ===================================================== */}

      {showCourses &&
        !loading &&
        courses.length > 0 && (

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              gap-8
            "
          >

            {courses.map((course) => (

              <div
                key={course._id}
                className={`
                  rounded-2xl
                  overflow-hidden
                  shadow-lg
                  border
                  border-purple-500/20
                  hover:border-purple-500
                  hover:shadow-purple-500/30
                  hover:-translate-y-2
                  transition-all
                  duration-300
                  ${
                    darkMode
                      ? "bg-[#1b1633]"
                      : "bg-white"
                  }
                `}
              >

                {/* =================================================
                    COURSE IMAGE
                ================================================= */}

                <img
                  src={course.image}
                  alt={course.title}
                  className="
                    w-full
                    h-52
                    object-cover
                  "
                />


                <div className="p-5">

                  {/* COURSE TITLE */}

                  <h2
                    className={`
                      text-2xl
                      font-bold
                      ${
                        darkMode
                          ? "text-white"
                          : "text-black"
                      }
                    `}
                  >
                    {course.title}
                  </h2>


                  {/* DESCRIPTION */}

                  <p
                    className={`
                      mt-3
                      text-sm
                      ${
                        darkMode
                          ? "text-gray-300"
                          : "text-gray-700"
                      }
                    `}
                  >
                    {course.description}
                  </p>


                  {/* INSTRUCTOR */}

                  <p
                    className={`
                      mt-3
                      text-sm
                      ${
                        darkMode
                          ? "text-purple-300"
                          : "text-purple-700"
                      }
                    `}
                  >
                    👨‍🏫 {course.instructor}
                  </p>


                  {/* CATEGORY */}

                  <p
                    className={`
                      mt-2
                      text-sm
                      ${
                        darkMode
                          ? "text-gray-300"
                          : "text-gray-700"
                      }
                    `}
                  >
                    📚 {course.category}
                  </p>


                  {/* DURATION */}

                  <p
                    className={`
                      mt-2
                      text-sm
                      ${
                        darkMode
                          ? "text-gray-300"
                          : "text-gray-700"
                      }
                    `}
                  >
                    ⏱️ {course.duration}
                  </p>


                  {/* RATING + PRICE */}

                  <div className="flex justify-between items-center mt-5">

                    <span className="text-yellow-400 font-semibold">
                      ⭐ {course.rating}
                    </span>

                    <span className="text-green-400 font-bold text-xl">
                      ₹ {course.price}
                    </span>

                  </div>


                  {/* ENROLL BUTTON */}

                  <button
                    onClick={() =>
                      handleEnroll(course._id)
                    }
                    className="
                      w-full
                      mt-6
                      bg-gradient-to-r
                      from-purple-600
                      to-pink-600
                      text-white
                      py-2
                      rounded-lg
                      font-semibold
                      hover:from-purple-700
                      hover:to-pink-700
                      transition-all
                      duration-300
                    "
                  >
                    Enroll Now
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

    </div>
  );
}

export default Courses;