import { useEffect, useState } from "react";

function Dashboard() {
  const [totalCourses, setTotalCourses] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [categories, setCategories] = useState(0);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const coursesResponse = await fetch(
        "http://localhost:3000/api/courses"
      );

      const coursesData = await coursesResponse.json();

      const courses = Array.isArray(coursesData)
        ? coursesData
        : coursesData.courses || [];

      setTotalCourses(courses.length);

      const uniqueCategories = [
        ...new Set(
          courses
            .map((course) => course.category)
            .filter((category) => category)
        ),
      ];

      setCategories(uniqueCategories.length);

      const usersResponse = await fetch(
        "http://localhost:3000/api/users"
      );

      const usersData = await usersResponse.json();

      const users = Array.isArray(usersData)
        ? usersData
        : usersData.users || [];

      setTotalUsers(users.length);
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-pink-500 rounded-2xl p-7 text-white shadow-lg">
        <h1 className="text-3xl font-bold">
          Welcome Back, Admin 👋
        </h1>

        <p className="mt-2 text-purple-100">
          Manage your LearnHub E-Learning platform from here.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Courses */}
        <div className="group bg-white rounded-2xl p-6 shadow-md border border-purple-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500 text-sm font-medium">
                Total Courses
              </p>

              <h2 className="text-4xl font-bold text-purple-700 mt-3">
                {totalCourses}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center text-3xl group-hover:scale-110 transition">
              📚
            </div>

          </div>

          <p className="text-xs text-gray-400 mt-4">
            Courses available on platform
          </p>
        </div>

        {/* Users */}
        <div className="group bg-white rounded-2xl p-6 shadow-md border border-pink-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500 text-sm font-medium">
                Total Users
              </p>

              <h2 className="text-4xl font-bold text-pink-600 mt-3">
                {totalUsers}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-pink-100 flex items-center justify-center text-3xl group-hover:scale-110 transition">
              👥
            </div>

          </div>

          <p className="text-xs text-gray-400 mt-4">
            Registered students
          </p>
        </div>

        {/* Enrollments */}
        <div className="group bg-white rounded-2xl p-6 shadow-md border border-blue-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500 text-sm font-medium">
                Enrollments
              </p>

              <h2 className="text-4xl font-bold text-blue-600 mt-3">
                0
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl group-hover:scale-110 transition">
              🎓
            </div>

          </div>

          <p className="text-xs text-gray-400 mt-4">
            Total course enrollments
          </p>
        </div>

        {/* Categories */}
        <div className="group bg-white rounded-2xl p-6 shadow-md border border-emerald-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-gray-500 text-sm font-medium">
                Categories
              </p>

              <h2 className="text-4xl font-bold text-emerald-600 mt-3">
                {categories}
              </h2>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-3xl group-hover:scale-110 transition">
              🗂️
            </div>

          </div>

          <p className="text-xs text-gray-400 mt-4">
            Course categories
          </p>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl shadow-md p-7">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Quick Actions ⚡
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Manage your platform quickly
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <button
            onClick={() => (window.location.href = "/add-course")}
            className="p-5 rounded-xl bg-purple-50 border border-purple-100 hover:bg-purple-100 transition text-left"
          >
            <div className="text-3xl mb-3">➕</div>

            <h3 className="font-bold text-purple-800">
              Add New Course
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Create and publish a new course
            </p>
          </button>

          <button
            onClick={() => (window.location.href = "/courses")}
            className="p-5 rounded-xl bg-blue-50 border border-blue-100 hover:bg-blue-100 transition text-left"
          >
            <div className="text-3xl mb-3">📚</div>

            <h3 className="font-bold text-blue-800">
              Manage Courses
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              View and manage all courses
            </p>
          </button>

          <button
            onClick={() => (window.location.href = "/users")}
            className="p-5 rounded-xl bg-pink-50 border border-pink-100 hover:bg-pink-100 transition text-left"
          >
            <div className="text-3xl mb-3">👥</div>

            <h3 className="font-bold text-pink-800">
              View Users
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Manage registered students
            </p>
          </button>

        </div>

      </div>

      {/* Platform Overview */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-7 border border-purple-100">

        <h2 className="text-xl font-bold text-gray-800">
          LearnHub Platform Overview 🚀
        </h2>

        <p className="text-gray-600 mt-2">
          Your E-Learning platform is ready to help students
          learn new skills and build their future.
        </p>

        <div className="flex flex-wrap gap-3 mt-5">

          <span className="px-4 py-2 rounded-full bg-white text-purple-700 text-sm font-medium shadow-sm">
            🎓 Student Learning
          </span>

          <span className="px-4 py-2 rounded-full bg-white text-pink-600 text-sm font-medium shadow-sm">
            📚 Online Courses
          </span>

          <span className="px-4 py-2 rounded-full bg-white text-blue-600 text-sm font-medium shadow-sm">
            💻 Digital Education
          </span>

          <span className="px-4 py-2 rounded-full bg-white text-emerald-600 text-sm font-medium shadow-sm">
            🚀 Skill Development
          </span>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;