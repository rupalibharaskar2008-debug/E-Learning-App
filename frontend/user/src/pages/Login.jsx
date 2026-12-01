
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // =========================
  // LOGIN
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const response = await axios.post(
        `${API_URL}/api/users/login`,
        {
          email,
          password,
        }
      );

      console.log("Login successful:", response.data);

      // =========================
      // SAVE LOGIN STATUS
      // =========================
      localStorage.setItem("userLoggedIn", "true");

      // =========================
      // SAVE USER INFORMATION
      // =========================
      if (response.data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );
      }

      setMessage(
        response.data.message || "Login successful!"
      );

      // =========================
      // CHECK SELECTED COURSE
      // =========================
      const selectedCourseId =
        localStorage.getItem("selectedCourseId");

      if (selectedCourseId) {
        // Remove after using it
        localStorage.removeItem("selectedCourseId");

        // Go to the same course
        navigate(`/courses/${selectedCourseId}`);
      } else {
        // Normal Login
        navigate("/dashboard");
      }

    } catch (error) {
      console.log("Login error:", error);

      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#090014] via-[#18002f] to-[#080018] px-4 relative overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 right-10 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl"></div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl"></div>

      {/* Login Card */}
      <div className="relative w-full max-w-md rounded-3xl bg-white/[0.07] backdrop-blur-xl border border-purple-400/20 shadow-2xl shadow-purple-900/30 p-8 md:p-10 hover:border-purple-400/40 transition-all duration-500">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 via-fuchsia-500 to-pink-500 text-3xl shadow-lg shadow-purple-500/30">
            🎓
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">

          <p className="text-purple-400 font-semibold tracking-wider text-sm mb-3">
            WELCOME TO LEARNHUB
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            Welcome Back 👋
          </h1>

          <p className="text-gray-400 mt-3">
            Login to continue your learning journey
          </p>

        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>

            <label className="block text-sm font-medium text-gray-200 mb-2">
              Email
            </label>

            <div className="relative">

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                📧
              </span>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-gray-500 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
              />

            </div>

          </div>

          {/* Password */}
          <div>

            <label className="block text-sm font-medium text-gray-200 mb-2">
              Password
            </label>

            <div className="relative">

              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                🔒
              </span>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-11 pr-20 py-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-gray-500 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-purple-400 hover:text-pink-400 transition"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>

          </div>

          {/* Error */}
          {error && (
            <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-400/20">
              <p className="text-red-400 text-sm text-center">
                {error}
              </p>
            </div>
          )}

          {/* Success */}
          {message && (
            <div className="px-4 py-3 rounded-xl bg-green-500/10 border border-green-400/20">
              <p className="text-green-400 text-sm text-center">
                {message}
              </p>
            </div>
          )}

          {/* Forgot Password */}
          <div className="text-right">
            <button
              type="button"
              className="text-sm text-purple-400 hover:text-pink-400 hover:underline transition"
            >
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white font-semibold shadow-lg shadow-purple-500/25 hover:scale-[1.02] hover:shadow-purple-500/50 transition-all duration-300"
          >
            Login 🚀
          </button>

        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-7">

          <div className="h-px flex-1 bg-white/10"></div>

          <span className="text-gray-500 text-sm">
            OR
          </span>

          <div className="h-px flex-1 bg-white/10"></div>

        </div>

        {/* Sign Up */}
        <p className="text-center text-gray-400">

          Don't have an account?{" "}

          <Link
            to="/Signup"
            className="text-purple-400 font-semibold hover:text-pink-400 hover:underline transition"
          >
            Sign Up
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;
