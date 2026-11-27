import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Lightfall from "../components/Lightfall";

function Home() {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  // =====================================================
  // SMART COURSE SEARCH
  // =====================================================

  const handleSearch = async () => {
    const query = searchQuery.trim();

    if (!query) {
      alert("Please enter a course name.");
      return;
    }

    setSearchLoading(true);

    try {
      // Get all courses from MongoDB
      const response = await axios.get(
        "http://localhost:3000/api/courses"
      );

      const courses = response.data.courses || [];

      // Remove common words from user sentence
      const searchWords = query
        .toLowerCase()
        .replace(/[.,!?]/g, "")
        .split(/\s+/)
        .filter(
          (word) =>
            word.length > 1 &&
            ![
              "i",
              "want",
              "to",
              "learn",
              "study",
              "course",
              "courses",
              "about",
              "please",
              "teach",
              "me",
              "the",
              "a",
              "an",
              "for",
              "from",
              "with",
              "my",
              "need",
              "like",
            ].includes(word)
        );

      // =================================================
      // EXACT COURSE TITLE MATCH
      // =================================================

      const matchedCourses = courses.filter((course) => {
        const title = (course.title || "")
          .toLowerCase()
          .trim();

        // Every important search word must be present
        // in the course title
        return searchWords.length > 0 &&
          searchWords.every((word) =>
            title.includes(word)
          );
      });

      // Save original search
      localStorage.setItem(
        "courseSearchQuery",
        query
      );

      // Save only matching courses
      localStorage.setItem(
        "matchedCourses",
        JSON.stringify(matchedCourses)
      );

      // Tell Courses page that smart search was used
      localStorage.setItem(
        "smartCourseSearch",
        "true"
      );

      // Go to Courses page
      navigate("/courses?search=smart");

    } catch (error) {
      console.error(
        "Smart course search error:",
        error
      );

      alert(
        "Unable to search courses right now. Please try again."
      );
    } finally {
      setSearchLoading(false);
    }
  };

  // =====================================================
  // ENTER KEY
  // =====================================================

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#020617] text-white">

      {/* =====================================================
          SMART COURSE SEARCH
          BELOW NAVBAR
      ===================================================== */}

      <section className="relative z-30 bg-[#020617] px-6 py-6">

        <div className="mx-auto max-w-4xl">

          <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[2px] text-purple-300">
            🎯 What would you like to learn?
          </p>

          <div
            className="
              flex
              items-center
              rounded-2xl
              border
              border-purple-400/40
              bg-white/10
              p-2
              shadow-xl
              backdrop-blur-xl
              transition-all
              focus-within:border-pink-400
            "
          >

            {/* Search Icon */}

            <div className="px-3 text-xl">
              🔍
            </div>

            {/* Search Input */}

            <input
              type="text"
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
              onKeyDown={handleSearchKeyDown}
              placeholder=" I want to learn..."
              className="
                flex-1
                bg-transparent
                px-2
                py-3
                text-base
                text-white
                outline-none
                placeholder-gray-400
              "
            />

            {/* Search Button */}

            <button
              onClick={handleSearch}
              disabled={searchLoading}
              className="
                rounded-xl
                bg-gradient-to-r
                from-purple-600
                to-pink-500
                px-6
                py-3
                font-semibold
                text-white
                shadow-lg
                transition-all
                hover:scale-105
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {searchLoading
                ? "Searching..."
                : "Search"}
            </button>

          </div>

          <p className="mt-2 text-center text-xs text-gray-500">
            Search for a specific course by name.
          </p>

        </div>

      </section>


      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative min-h-[550px] overflow-hidden">

        {/* Lightfall Background */}

        <div className="absolute inset-0">

          <Lightfall
            color="#8B5CF6"
            color2="#6366F1"
            color3="#EC4899"
            backgroundColor="#020617"
            speed={0.55}
            streakCount={4}
            streakWidth={1.2}
          />

        </div>

        <div className="absolute inset-0 bg-black/20"></div>


        {/* HERO CONTENT */}

        <div
          className="
            relative
            z-10
            mx-auto
            grid
            min-h-[550px]
            max-w-6xl
            items-center
            gap-10
            px-8
            py-16
            md:grid-cols-2
          "
        >

          {/* LEFT SIDE */}

          <div>

            <p className="mb-5 text-sm font-semibold uppercase tracking-[3px] text-purple-300">
              Welcome to LearnHub
            </p>

            <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">

              Learn New Skills

              <br />

              <span className="bg-gradient-to-r from-purple-300 via-pink-400 to-purple-500 bg-clip-text text-transparent">
                Build Your
              </span>

              <br />

              <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                Future 🚀
              </span>

            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-200 md:text-lg">
              Join thousands of students learning Web Development,
              AI, Data Science and Programming from industry experts.
            </p>

            {/* BUTTONS */}

            <div className="mt-8 flex flex-wrap gap-4">

              <button
                onClick={() => navigate("/courses")}
                className="
                  rounded-full
                  bg-gradient-to-r
                  from-purple-600
                  to-pink-500
                  px-8
                  py-4
                  font-bold
                  text-white
                  shadow-lg
                  transition
                  duration-300
                  hover:scale-105
                "
              >
                Explore Courses
              </button>

              <button
                onClick={() => navigate("/courses")}
                className="
                  rounded-full
                  border
                  border-purple-300/60
                  bg-white/5
                  px-8
                  py-4
                  font-bold
                  text-white
                  backdrop-blur
                  transition
                  duration-300
                  hover:bg-white/10
                "
              >
                Watch Demo
              </button>

            </div>

          </div>


          {/* RIGHT SIDE */}

          <div className="relative flex items-center justify-center md:justify-end">

            {/* Purple Glow */}

            <div
              className="
                absolute
                h-[350px]
                w-[350px]
                rounded-full
                bg-purple-600/30
                blur-[100px]
                animate-pulse
              "
            ></div>

            {/* Learning Image */}

            <img
              src="/learning.png"
              alt="Online Learning"
              className="
                relative
                z-10
                h-[430px]
                w-[430px]
                object-contain
                drop-shadow-[0_25px_45px_rgba(168,85,247,0.55)]
                transition-all
                duration-700
                hover:scale-110
                hover:-rotate-2
                animate-learning
              "
            />

            {/* Floating Book */}

            <div
              className="
                absolute
                right-5
                top-10
                z-20
                text-4xl
                animate-bounce
              "
            >
              📚
            </div>

            {/* Floating Bulb */}

            <div
              className="
                absolute
                bottom-10
                left-10
                z-20
                text-4xl
                float-animation
              "
            >
              💡
            </div>

            {/* Floating Graduation Cap */}

            <div
              className="
                absolute
                right-0
                top-1/2
                z-20
                text-3xl
                float-animation
              "
            >
              🎓
            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          FEATURES SECTION
      ===================================================== */}

      <section className="relative bg-[#020617] px-6 py-20">

        <div className="mx-auto max-w-6xl">

          <div className="mb-12 text-center">

            <p className="text-sm font-semibold uppercase tracking-[3px] text-purple-400">
              Why LearnHub?
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Everything You Need to Learn
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-400">
              Learn through courses, videos, quizzes and AI-powered
              assistance.
            </p>

          </div>


          <div className="grid gap-6 md:grid-cols-3">

            {/* Feature 1 */}

            <div
              className="
                rounded-2xl
                border
                border-purple-500/20
                bg-white/5
                p-7
                backdrop-blur
                transition
                duration-300
                hover:-translate-y-2
                hover:border-purple-500/50
              "
            >

              <div className="mb-5 text-5xl">
                📚
              </div>

              <h3 className="text-xl font-bold">
                Quality Courses
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Learn from structured courses with lessons,
                videos and practical content.
              </p>

            </div>


            {/* Feature 2 */}

            <div
              className="
                rounded-2xl
                border
                border-purple-500/20
                bg-white/5
                p-7
                backdrop-blur
                transition
                duration-300
                hover:-translate-y-2
                hover:border-purple-500/50
              "
            >

              <div className="mb-5 text-5xl">
                🤖
              </div>

              <h3 className="text-xl font-bold">
                LearnHub AI
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Ask questions anytime and get instant
                AI-powered explanations.
              </p>

            </div>


            {/* Feature 3 */}

            <div
              className="
                rounded-2xl
                border
                border-purple-500/20
                bg-white/5
                p-7
                backdrop-blur
                transition
                duration-300
                hover:-translate-y-2
                hover:border-purple-500/50
              "
            >

              <div className="mb-5 text-5xl">
                🏆
              </div>

              <h3 className="text-xl font-bold">
                Quiz & Certificate
              </h3>

              <p className="mt-3 leading-7 text-gray-400">
                Complete your lessons, pass the quiz and
                earn your certificate.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          AI CALL TO ACTION
      ===================================================== */}

      <section
        className="
          relative
          overflow-hidden
          bg-gradient-to-r
          from-purple-900
          via-indigo-900
          to-purple-900
          px-6
          py-20
        "
      >

        <div className="mx-auto max-w-4xl text-center">

          <div className="mb-5 text-6xl">
            🤖
          </div>

          <h2 className="text-3xl font-extrabold md:text-5xl">
            Have a Question?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-300">
            Ask LearnHub AI and get a quick explanation for
            your programming and computer science questions.
          </p>

          <button
            onClick={() => navigate("/ai-chat")}
            className="
              mt-8
              rounded-full
              bg-white
              px-8
              py-4
              font-bold
              text-purple-700
              shadow-xl
              transition
              duration-300
              hover:scale-105
            "
          >
            Ask LearnHub AI 🤖
          </button>

        </div>

      </section>

    </div>
  );
}

export default Home;