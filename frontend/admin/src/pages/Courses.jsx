
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../api";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // FETCH COURSES
  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/api/courses`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch courses");
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setCourses(data);
      } else if (Array.isArray(data.courses)) {
        setCourses(data.courses);
      } else {
        setCourses([]);
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
      setError(
        "Unable to load courses. Please check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // EDIT COURSE
  const handleEditCourse = (id) => {
    navigate(`/edit-course/${id}`);
  };

  // DELETE COURSE
  const handleDeleteCourse = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    try {
      setError("");
      setMessage("");

      const response = await fetch(
        `${API_URL}/api/courses/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to delete course"
        );
      }

      setMessage("Course deleted successfully!");

      fetchCourses();
    } catch (error) {
      console.error("Error deleting course:", error);
      setError(error.message);
    }
  };

  return (
    <div className="min-h-full">

      {/* HEADER */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Courses
          </h1>

          <p className="mt-2 text-gray-600">
            Manage all courses available on LearnHub.
          </p>
        </div>

        {/* REFRESH BUTTON */}
        <button
          onClick={fetchCourses}
          className="w-fit rounded-lg border border-purple-200 bg-white px-5 py-2.5 font-semibold text-purple-600 shadow-sm transition hover:bg-purple-50"
        >
          🔄 Refresh
        </button>

      </div>

      {/* SUCCESS MESSAGE */}
      {message && (
        <div className="mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-700">
          ✓ {message}
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-600">
          ⚠ {error}
        </div>
      )}

      {/* COURSE COUNT */}
      {!loading && (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">

          {/* TOTAL COURSES */}
          <div className="rounded-xl bg-white p-5 shadow-md">

            <p className="text-sm font-medium text-gray-500">
              Total Courses
            </p>

            <p className="mt-1 text-3xl font-bold text-purple-600">
              {courses.length}
            </p>

          </div>

          {/* LEARNHUB */}
          <div className="rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 p-5 text-white shadow-md">

            <p className="text-sm font-medium text-purple-100">
              LearnHub
            </p>

            <p className="mt-1 text-xl font-bold">
              Online Courses
            </p>

          </div>

          {/* PLATFORM */}
          <div className="rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 p-5 text-white shadow-md">

            <p className="text-sm font-medium text-pink-100">
              Platform
            </p>

            <p className="mt-1 text-xl font-bold">
              E-Learning
            </p>

          </div>

        </div>
      )}

      {/* COURSES TABLE */}
      <div className="mt-8 overflow-hidden rounded-xl bg-white shadow-md">

        {/* LOADING */}
        {loading ? (
          <div className="p-10 text-center">

            <div className="text-4xl">
              ⏳
            </div>

            <p className="mt-3 text-gray-600">
              Loading courses...
            </p>

          </div>

        ) : courses.length === 0 ? (

          /* NO COURSES */
          <div className="p-10 text-center">

            <div className="text-5xl">
              📚
            </div>

            <h3 className="mt-3 text-lg font-semibold text-gray-800">
              No courses found
            </h3>

            <p className="mt-1 text-gray-500">
              Add a course to see it here.
            </p>

          </div>

        ) : (

          /* COURSE TABLE */
          <div className="overflow-x-auto">

            <table className="w-full min-w-[1100px]">

              {/* TABLE HEADER */}
              <thead className="bg-gradient-to-r from-purple-600 to-pink-500 text-white">

                <tr>

                  <th className="px-5 py-4 text-left font-semibold">
                    #
                  </th>

                  <th className="px-5 py-4 text-left font-semibold">
                    Course
                  </th>

                  <th className="px-5 py-4 text-left font-semibold">
                    Instructor
                  </th>

                  <th className="px-5 py-4 text-left font-semibold">
                    Category
                  </th>

                  <th className="px-5 py-4 text-left font-semibold">
                    Duration
                  </th>

                  <th className="px-5 py-4 text-left font-semibold">
                    Price
                  </th>

                  <th className="px-5 py-4 text-left font-semibold">
                    Rating
                  </th>

                  <th className="px-5 py-4 text-center font-semibold">
                    Action
                  </th>

                </tr>

              </thead>

              {/* TABLE BODY */}
              <tbody>

                {courses.map((course, index) => (

                  <tr
                    key={course._id}
                    className="border-b border-gray-100 transition hover:bg-purple-50"
                  >

                    {/* NUMBER */}
                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>

                    {/* COURSE */}
                    <td className="px-5 py-4">

                      <div className="flex items-center gap-3">

                        {course.image ? (
                          <img
                            src={course.image}
                            alt={course.title}
                            className="h-12 w-16 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-xl">
                            📚
                          </div>
                        )}

                        <div>

                          <p className="font-semibold text-gray-800">
                            {course.title}
                          </p>

                          <p className="mt-1 max-w-[220px] truncate text-xs text-gray-500">
                            {course.description}
                          </p>

                        </div>

                      </div>

                    </td>

                    {/* INSTRUCTOR */}
                    <td className="px-5 py-4 text-gray-600">
                      {course.instructor || "N/A"}
                    </td>

                    {/* CATEGORY */}
                    <td className="px-5 py-4">

                      <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-700">
                        {course.category || "General"}
                      </span>

                    </td>

                    {/* DURATION */}
                    <td className="px-5 py-4 text-gray-600">
                      {course.duration || "N/A"}
                    </td>

                    {/* PRICE */}
                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {course.price
                        ? `₹${course.price}`
                        : "Free"}
                    </td>

                    {/* RATING */}
                    <td className="px-5 py-4">

                      <span className="font-semibold text-yellow-600">
                        ⭐ {course.rating || 5}
                      </span>

                    </td>

                    {/* ACTION */}
                    <td className="px-5 py-4">

                      <div className="flex items-center justify-center gap-2">

                        {/* EDIT BUTTON */}
                        <button
                          onClick={() =>
                            handleEditCourse(course._id)
                          }
                          className="rounded-lg bg-purple-50 px-4 py-2 font-medium text-purple-600 transition hover:bg-purple-100"
                        >
                          ✏️ Edit
                        </button>

                        {/* DELETE BUTTON */}
                        <button
                          onClick={() =>
                            handleDeleteCourse(course._id)
                          }
                          className="rounded-lg bg-red-50 px-4 py-2 font-medium text-red-600 transition hover:bg-red-100"
                        >
                          🗑️ Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default Courses;
