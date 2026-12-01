
import { useState } from "react";
import API_URL from "../api";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check password
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      // Send data to backend
      const response = await fetch(`${API_URL}/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Signup failed!");
        return;
      }

      alert("Account created successfully! 🎉");

      // Clear form
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error("Signup Error:", error);
      alert("Unable to connect to server!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#090014] flex items-center justify-center px-4 py-12">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] bg-purple-700/30 rounded-full blur-[130px]" />

      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-fuchsia-600/25 rounded-full blur-[140px]" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-violet-600/10 rounded-full blur-[160px]" />

      {/* Signup Card */}
      <div className="relative w-full max-w-md">

        {/* Glow Border */}
        <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 rounded-[28px] opacity-40 blur-sm" />

        <div className="relative bg-[#130021]/95 backdrop-blur-xl border border-purple-500/20 rounded-[28px] p-8 shadow-2xl">

          {/* Heading */}
          <div className="text-center mb-8">

            {/* Icon */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-500 shadow-lg shadow-purple-600/30 mb-5">
              <span className="text-3xl">🎓</span>
            </div>

            <h1 className="text-3xl font-bold text-white">
              Create Account
            </h1>

            <p className="text-gray-400 mt-2 text-sm">
              Start your learning journey with LearnHub
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-gray-500 outline-none transition-all duration-300 focus:border-purple-500 focus:bg-purple-500/[0.08] focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-gray-500 outline-none transition-all duration-300 focus:border-purple-500 focus:bg-purple-500/[0.08] focus:ring-2 focus:ring-purple-500/20"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                  className="w-full px-4 py-3.5 pr-16 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-gray-500 outline-none transition-all duration-300 focus:border-purple-500 focus:bg-purple-500/[0.08] focus:ring-2 focus:ring-purple-500/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-400 hover:text-fuchsia-400 transition"
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  className="w-full px-4 py-3.5 pr-16 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-gray-500 outline-none transition-all duration-300 focus:border-purple-500 focus:bg-purple-500/[0.08] focus:ring-2 focus:ring-purple-500/20"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-purple-400 hover:text-fuchsia-400 transition"
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full py-3.5 mt-2 overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white font-semibold shadow-lg shadow-purple-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-purple-500/40 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span className="relative z-10">
                {loading ? "Creating Account..." : "Create Account"}
              </span>

              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

          </form>

          {/* Login */}
          <div className="mt-7 text-center">
            <p className="text-gray-400 text-sm">
              Already have an account?{" "}
              <span className="text-purple-400 font-semibold cursor-pointer hover:text-fuchsia-400 transition">
                Login
              </span>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Signup;
