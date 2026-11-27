import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  return (
    <nav className="sticky top-0 z-50 bg-black/60 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-10 py-5">

        {/* Logo */}
        <h1 className="flex items-center gap-4 cursor-pointer group">
          <span
            className="flex items-center justify-center
            w-14 h-14
            rounded-full
            border-2 border-purple-500
            bg-purple-600/20
            text-3xl
            shadow-lg
            group-hover:scale-110
            group-hover:rotate-12
            transition-all duration-300"
          >
            🎓
          </span>

          <span className="text-3xl font-bold text-purple-400 group-hover:text-purple-300 transition duration-300">
            LearnHub
          </span>
        </h1>

        {/* Navigation */}
        <div className="flex items-center gap-8">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-purple-400 font-bold border-b-2 border-purple-400 pb-1"
                : "hover:text-purple-300 transition duration-300"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/courses"
            className={({ isActive }) =>
              isActive
                ? "text-purple-400 font-bold border-b-2 border-purple-400 pb-1"
                : "hover:text-purple-300 transition duration-300"
            }
          >
            Courses
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-purple-400 font-bold border-b-2 border-purple-400 pb-1"
                : "hover:text-purple-300 transition duration-300"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive
                ? "text-purple-400 font-bold border-b-2 border-purple-400 pb-1"
                : "hover:text-purple-300 transition duration-300"
            }
          >
            Contact
          </NavLink>

          <NavLink
            to="/login"
            className="bg-purple-600 px-5 py-2 rounded-lg hover:bg-purple-700 transition duration-300"
          >
            Login
          </NavLink>

          <NavLink
            to="/signup"
            className="border border-purple-500 px-5 py-2 rounded-lg hover:bg-purple-600 hover:text-white transition duration-300"
          >
            Sign Up
          </NavLink>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="relative w-16 h-9 bg-purple-600 rounded-full transition-all duration-300"
          >
            <div
              className={`absolute top-1 w-7 h-7 rounded-full bg-white flex items-center justify-center transition-all duration-300 ${
                darkMode ? "left-8" : "left-1"
              }`}
            >
              {darkMode ? "🌙" : "☀️"}
            </div>
          </button>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;