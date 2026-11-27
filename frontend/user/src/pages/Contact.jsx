
import { useState } from "react";
import axios from "axios";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSubmitted(false);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitted(false);
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/contacts",
        formData
      );

      console.log("Contact message sent:", response.data);

      setSubmitted(true);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.log("Contact error:", error);

      setError(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#090014] via-[#18002f] to-[#080018] text-white px-6 py-16 relative overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl"></div>

      <div className="absolute top-[450px] right-0 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 left-1/3 w-72 h-72 bg-violet-600/20 rounded-full blur-3xl"></div>


      {/* Heading */}
      <div className="relative text-center max-w-3xl mx-auto mb-14">

        <p className="text-purple-400 font-semibold tracking-[0.2em] text-sm mb-4">
          💬 GET IN TOUCH
        </p>

        <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
          Contact{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
            LearnHub
          </span>
        </h1>

        <p className="text-gray-300 text-lg leading-relaxed">
          Have a question, suggestion, or need help? Feel free to reach out
          to us. We would love to hear from you.
        </p>

        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-7 rounded-full shadow-lg shadow-purple-500/40"></div>

      </div>


      {/* Main Section */}
      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-10">


        {/* Contact Information */}
        <div className="group bg-white/[0.07] backdrop-blur-xl border border-purple-400/20 rounded-3xl p-8 md:p-10 shadow-2xl shadow-purple-900/20 hover:border-purple-400/50 transition-all duration-500">

          {/* Icon */}
          <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-3xl mb-7 shadow-lg shadow-purple-500/30">
            🤝
          </div>

          <h2 className="text-3xl font-bold mb-5">
            Let's Connect
          </h2>

          <p className="text-gray-400 leading-relaxed mb-10">
            Whether you have a question about our courses or want to share
            your feedback, our team is here to help.
          </p>


          {/* Email */}
          <div className="flex items-start gap-5 mb-7 group/item">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-500/15 text-xl group-hover/item:bg-purple-500/30 transition">
              📧
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Email
              </h3>

              <p className="text-gray-400 mt-1">
                support@learnhub.com
              </p>
            </div>

          </div>


          {/* Phone */}
          <div className="flex items-start gap-5 mb-7 group/item">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-pink-500/15 text-xl group-hover/item:bg-pink-500/30 transition">
              📞
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Phone
              </h3>

              <p className="text-gray-400 mt-1">
                +91 98765 43210
              </p>
            </div>

          </div>


          {/* Location */}
          <div className="flex items-start gap-5 group/item">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-purple-500/15 text-xl group-hover/item:bg-purple-500/30 transition">
              📍
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Location
              </h3>

              <p className="text-gray-400 mt-1">
                Maharashtra, India
              </p>
            </div>

          </div>


          {/* Small Bottom Box */}
          <div className="mt-10 p-5 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-400/20">

            <p className="text-gray-300 text-sm">
              ✨ We are always happy to help students learn, grow and build
              their future.
            </p>

          </div>

        </div>


        {/* Contact Form */}
        <div className="bg-white/[0.07] backdrop-blur-xl border border-purple-400/20 rounded-3xl p-8 md:p-10 shadow-2xl shadow-purple-900/20 hover:border-purple-400/50 transition-all duration-500">

          <div className="flex items-center gap-4 mb-7">

            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-xl shadow-lg shadow-purple-500/20">
              ✉️
            </div>

            <h2 className="text-2xl md:text-3xl font-bold">
              Send Us a Message
            </h2>

          </div>


          <form onSubmit={handleSubmit} className="space-y-5">


            {/* Name */}
            <div>

              <label className="block text-sm font-medium text-gray-200 mb-2">
                Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-gray-500 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
              />

            </div>


            {/* Email */}
            <div>

              <label className="block text-sm font-medium text-gray-200 mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-gray-500 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300"
              />

            </div>


            {/* Subject */}
            <div>

              <label className="block text-sm font-medium text-gray-200 mb-2">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-gray-500 outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 transition-all duration-300"
              />

            </div>


            {/* Message */}
            <div>

              <label className="block text-sm font-medium text-gray-200 mb-2">
                Message
              </label>

              <textarea
                name="message"
                rows="5"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-3.5 rounded-xl bg-white/[0.06] border border-white/10 text-white placeholder-gray-500 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all duration-300 resize-none"
              ></textarea>

            </div>


            {/* Error Message */}
            {error && (
              <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-400/20">
                <p className="text-red-400 text-sm text-center">
                  {error}
                </p>
              </div>
            )}


            {/* Success Message */}
            {submitted && (
              <div className="px-4 py-3 rounded-xl bg-green-500/10 border border-green-400/20">
                <p className="text-green-400 text-sm text-center">
                  Your message has been submitted successfully! ✅
                </p>
              </div>
            )}


            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white font-semibold shadow-lg shadow-purple-500/25 hover:scale-[1.02] hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? "Sending..." : "Send Message 🚀"}
            </button>

          </form>

        </div>

      </div>


      {/* Bottom Section */}
      <div className="relative text-center mt-20">

        <p className="text-gray-500 text-sm">
          LearnHub — Learn Today. Grow Tomorrow. 🚀
        </p>

      </div>

    </div>
  );
}

export default Contact;

