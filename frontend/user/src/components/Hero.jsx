import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ThemeContext } from "../context/ThemeContext";
import Lightfall from "../components/Lightfall";

function Hero() {
  const { darkMode } = useContext(ThemeContext);
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      alert("Please tell us what you want to learn.");
      return;
    }

    setSearchLoading(true);

    try {
      // Save user's search
      localStorage.setItem(
        "courseSearchQuery",
        searchQuery.trim()
      );

      // Check login
      const isLoggedIn =
        localStorage.getItem("userLoggedIn") === "true";

      // If user is not logged in → Login
      if (!isLoggedIn) {
        navigate("/login");
        return;
      }

      // Get all courses from backend
      const response = await axios.get(
        "http://localhost:3000/api/courses"
      );

      const courses =
        response.data.courses || response.data || [];

      // Convert user query into words
      const searchWords = searchQuery
        .toLowerCase()
        .split(/\s+/)
        .filter(
          (word) =>
            word.length > 2 &&
            ![
              "want",
              "learn",
              "course",
              "courses",
              "about",
              "related",
              "need",
              "like",
              "study",
              "the",
              "for",
              "and",
              "from",
            ].includes(word)
        );

      // Find matching courses
      const matchedCourses = courses.filter((course) => {
        const courseText = `
          ${course.title || ""}
          ${course.description || ""}
          ${course.category || ""}
          ${course.instructor || ""}
        `.toLowerCase();

        return searchWords.some((word) =>
          courseText.includes(word)
        );
      });

      // Save matching courses
      localStorage.setItem(
        "matchedCourses",
        JSON.stringify(matchedCourses)
      );

      // Go to courses page
      navigate("/courses?search=smart");

    } catch (error) {
      console.log("Smart search error:", error);

      alert(
        "Unable to search courses right now. Please try again."
      );
    } finally {
      setSearchLoading(false);
    }
  };

  return (
    <section
      className={`relative min-h-screen overflow-hidden grid md:grid-cols-2 gap-12 items-center px-10 py-24 transition-all duration-300 ${
        darkMode ? "text-white" : "text-black"
      }`}
    >

      {/* LIGHTFALL BACKGROUND */}

      <div className="absolute inset-0 -z-20">
        <Lightfall
          colors={
            darkMode
              ? ["#A6C8FF", "#5227FF", "#FF9FFC"]
              : ["#38BDF8", "#60A5FA", "#A5F3FC"]
          }
          backgroundColor={
            darkMode ? "#0A29FF" : "#F8FAFC"
          }
          speed={0.5}
          streakCount={2}
          streakWidth={1}
          streakLength={1}
          glow={1}
          density={0.6}
          twinkle={1}
          zoom={3}
          backgroundGlow={0.5}
          opacity={1}
          mouseInteraction={true}
          mouseStrength={0.5}
          mouseRadius={1}
        />
      </div>

      {/* BACKGROUND GLOW */}

      <div className="absolute -top-32 -left-32 w-[420px] h-[420px] bg-purple-600/20 rounded-full blur-[120px] rotate-blob"></div>

      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-pink-500/20 rounded-full blur-[120px] rotate-blob"></div>

      <div className="absolute top-40 left-1/2 w-60 h-60 bg-cyan-500/20 rounded-full blur-[100px] float-animation"></div>

      {/* FLOATING ICONS */}

      <div className="absolute top-20 right-20 text-5xl float-animation opacity-20">
        💻
      </div>

      <div className="absolute bottom-24 left-20 text-5xl float-animation opacity-20">
        📚
      </div>

      <div className="absolute top-1/2 right-1/3 text-5xl float-animation opacity-20">
        🚀
      </div>

      <div className="absolute bottom-16 right-10 text-5xl float-animation opacity-20">
        🎯
      </div>

      {/* LEFT SIDE */}

      <div className="relative z-10">

        <p className="text-purple-400 font-semibold tracking-widest uppercase">
          Welcome To LearnHub
        </p>

        <h1 className="text-6xl font-extrabold leading-tight mt-4">
          Learn New Skills
          <br />

          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            Build Your Future 🚀
          </span>
        </h1>

        <p
          className={`mt-6 text-lg leading-8 max-w-xl ${
            darkMode
              ? "text-gray-300"
              : "text-gray-700"
          }`}
        >
          Join thousands of students learning Web Development,
          AI, Data Science and Programming from industry experts.
        </p>

        {/* ================================
            SMART COURSE SEARCH
        ================================= */}

        <div className="mt-8 max-w-xl">

          <p
            className={`mb-3 font-medium ${
              darkMode
                ? "text-gray-200"
                : "text-gray-700"
            }`}
          >
            🎯 What would you like to learn?
          </p>

          <div
            className="
              flex
              items-center
              bg-white/10
              backdrop-blur-xl
              border
              border-purple-400/50
              rounded-2xl
              p-2
              shadow-xl
              focus-within:border-pink-400
              transition-all
            "
          >

            <input
              type="text"
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              placeholder="e.g. I want to learn React..."
              className={`
                flex-1
                bg-transparent
                outline-none
                px-4
                py-3
                text-base
                ${
                  darkMode
                    ? "text-white placeholder-gray-400"
                    : "text-black placeholder-gray-500"
                }
              `}
            />

            <button
              onClick={handleSearch}
              disabled={searchLoading}
              className="
                bg-gradient-to-r
                from-purple-600
                to-pink-500
                px-6
                py-3
                rounded-xl
                font-semibold
                text-white
                hover:scale-105
                transition-all
                disabled:opacity-50
              "
            >
              {searchLoading
                ? "Searching..."
                : "Search 🔍"}
            </button>

          </div>

          <p
            className={`text-sm mt-2 ${
              darkMode
                ? "text-gray-400"
                : "text-gray-500"
            }`}
          >
            Tell us what you want to learn and we'll find
            related courses for you.
          </p>

        </div>

        {/* BUTTONS */}

        <div className="flex gap-5 mt-8">

          <button
            onClick={() => navigate("/courses")}
            className="bg-gradient-to-r from-purple-600 to-pink-500 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-110 glow"
          >
            Explore Courses
          </button>

          <button
            className="border border-purple-500 hover:bg-purple-600 hover:scale-105 px-8 py-4 rounded-full font-semibold transition-all duration-300"
          >
            Watch Demo
          </button>

        </div>

        {/* STATS */}

        <div className="flex gap-10 mt-14">

          <div className="hover:scale-110 transition duration-300 cursor-pointer">
            <h2 className="text-3xl font-bold text-purple-400">
              10K+
            </h2>

            <p className="text-gray-400">
              Students
            </p>
          </div>

          <div className="hover:scale-110 transition duration-300 cursor-pointer">
            <h2 className="text-3xl font-bold text-purple-400">
              200+
            </h2>

            <p className="text-gray-400">
              Courses
            </p>
          </div>

          <div className="hover:scale-110 transition duration-300 cursor-pointer">
            <h2 className="text-3xl font-bold text-purple-400">
              50+
            </h2>

            <p className="text-gray-400">
              Mentors
            </p>
          </div>

        </div>

      </div>

      {/* RIGHT SIDE - LEARNING IMAGE */}

      <div className="relative z-10 flex justify-center items-center">

        <div className="absolute w-[420px] h-[420px] bg-purple-600/30 rounded-full blur-[100px] animate-pulse"></div>

        <div
          className="
            relative
            group
            w-[420px]
            h-[480px]
            flex
            items-center
            justify-center
            rounded-[40px]
            bg-white/10
            backdrop-blur-xl
            border
            border-purple-500/50
            shadow-2xl
            overflow-hidden
            transition-all
            duration-500
            hover:scale-105
            hover:border-pink-400
            hover:shadow-purple-500/50
            animate-learning
          "
        >

          <img
            src="/learning.png"
            alt="Online Learning"
            className="
              relative
              z-10
              w-[90%]
              h-[90%]
              object-contain
              drop-shadow-[0_20px_40px_rgba(168,85,247,0.5)]
              transition-all
              duration-700
              group-hover:scale-110
              group-hover:-rotate-2
            "
          />

          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-purple-900/70 to-transparent"></div>

          <div className="absolute bottom-7 z-20 text-center w-full">

            <h2 className="text-3xl font-bold text-white">
              Online Learning
            </h2>

            <p className="text-gray-200 mt-2">
              Learn Anytime • Anywhere
            </p>

          </div>

        </div>

        <div className="absolute top-10 right-5 text-4xl animate-bounce">
          📚
        </div>

        <div className="absolute bottom-10 left-5 text-4xl float-animation">
          💡
        </div>

        <div className="absolute top-1/2 -right-8 text-3xl float-animation">
          🎓
        </div>

      </div>

    </section>
  );
}

export default Hero;