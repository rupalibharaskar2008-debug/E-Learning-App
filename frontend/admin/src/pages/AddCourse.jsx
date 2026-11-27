

import { useState } from "react";
import axios from "axios";

function AddCourse() {
  const [course, setCourse] = useState({
    title: "",
    description: "",
    category: "",
    instructor: "",
    duration: "",
    price: "",
    image: "",
  });

  // Lessons
  const [lessons, setLessons] = useState([
    {
      title: "",
      video: null,
    },
  ]);

  const handleChange = (e) => {
    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  };

  // Lesson title change
  const handleLessonTitleChange = (index, value) => {
    const updatedLessons = [...lessons];

    updatedLessons[index].title = value;

    setLessons(updatedLessons);
  };

  // Lesson video change
  const handleVideoChange = (index, file) => {
    const updatedLessons = [...lessons];

    updatedLessons[index].video = file;

    setLessons(updatedLessons);
  };

  // Add another lesson
  const addLesson = () => {
    setLessons([
      ...lessons,
      {
        title: "",
        video: null,
      },
    ]);
  };

  // Remove lesson
  const removeLesson = (index) => {
    if (lessons.length === 1) {
      alert("At least one lesson is required.");
      return;
    }

    const updatedLessons = lessons.filter(
      (_, lessonIndex) => lessonIndex !== index
    );

    setLessons(updatedLessons);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check lessons
    for (let i = 0; i < lessons.length; i++) {
      if (!lessons[i].title.trim()) {
        alert(`Please enter Lesson ${i + 1} title.`);
        return;
      }

      if (!lessons[i].video) {
        alert(`Please select video for Lesson ${i + 1}.`);
        return;
      }
    }

    try {
      const formData = new FormData();

      // Course details
      formData.append("title", course.title);
      formData.append("description", course.description);
      formData.append("category", course.category);
      formData.append("instructor", course.instructor);
      formData.append("duration", course.duration);
      formData.append("price", course.price);
      formData.append("image", course.image);

      // Only lesson titles go as JSON
      const lessonData = lessons.map((lesson) => ({
        title: lesson.title,
      }));

      formData.append("lessons", JSON.stringify(lessonData));

      // Add all videos
      lessons.forEach((lesson) => {
        formData.append("lessonVideos", lesson.video);
      });

      const response = await axios.post(
        "http://localhost:3000/api/courses",
        formData
      );

      console.log(response.data);

      alert("Course added successfully! 🎉");

      // Reset course
      setCourse({
        title: "",
        description: "",
        category: "",
        instructor: "",
        duration: "",
        price: "",
        image: "",
      });

      // Reset lessons
      setLessons([
        {
          title: "",
          video: null,
        },
      ]);
    } catch (error) {
      console.log("Error adding course:", error);

      console.log("Backend error:", error.response?.data);

      alert(
        error.response?.data?.message ||
          "Failed to add course"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#10001c] via-[#1b0630] to-[#090014] text-white p-6 md:p-8">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 via-fuchsia-500 to-pink-500 flex items-center justify-center text-2xl shadow-lg shadow-purple-500/30">
            ➕
          </div>

          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
              Add New Course
            </h1>

            <p className="mt-1 text-gray-400">
              Create a new course for students.
            </p>
          </div>

        </div>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl bg-white/5 backdrop-blur-xl border border-purple-500/20 p-6 md:p-8 rounded-2xl shadow-2xl shadow-purple-950/30"
      >

        {/* Course Title */}
        <div className="mb-5">
          <label className="block text-purple-200 font-medium mb-2">
            Course Title
          </label>

          <input
            type="text"
            name="title"
            value={course.title}
            onChange={handleChange}
            placeholder="Enter course title"
            required
            className="w-full bg-black/20 border border-purple-400/20 text-white placeholder-gray-500 rounded-xl px-4 py-3 outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

        {/* Description */}
        <div className="mb-5">
          <label className="block text-purple-200 font-medium mb-2">
            Description
          </label>

          <textarea
            name="description"
            value={course.description}
            onChange={handleChange}
            rows="4"
            placeholder="Enter course description"
            required
            className="w-full bg-black/20 border border-purple-400/20 text-white placeholder-gray-500 rounded-xl px-4 py-3 outline-none transition resize-none focus:border-fuchsia-500 focus:ring-2 focus:ring-purple-500/20"
          ></textarea>
        </div>

        {/* Instructor */}
        <div className="mb-5">
          <label className="block text-purple-200 font-medium mb-2">
            Instructor
          </label>

          <input
            type="text"
            name="instructor"
            value={course.instructor}
            onChange={handleChange}
            placeholder="Enter instructor name"
            required
            className="w-full bg-black/20 border border-purple-400/20 text-white placeholder-gray-500 rounded-xl px-4 py-3 outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

        {/* Category */}
        <div className="mb-5">
          <label className="block text-purple-200 font-medium mb-2">
            Category
          </label>

          <input
            type="text"
            name="category"
            value={course.category}
            onChange={handleChange}
            placeholder="e.g. Frontend, Backend, Full Stack"
            required
            className="w-full bg-black/20 border border-purple-400/20 text-white placeholder-gray-500 rounded-xl px-4 py-3 outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

        {/* Duration */}
        <div className="mb-5">
          <label className="block text-purple-200 font-medium mb-2">
            Duration
          </label>

          <input
            type="text"
            name="duration"
            value={course.duration}
            onChange={handleChange}
            placeholder="e.g. 3 Months"
            required
            className="w-full bg-black/20 border border-purple-400/20 text-white placeholder-gray-500 rounded-xl px-4 py-3 outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

        {/* Price */}
        <div className="mb-5">
          <label className="block text-purple-200 font-medium mb-2">
            Price
          </label>

          <input
            type="number"
            name="price"
            value={course.price}
            onChange={handleChange}
            placeholder="Enter course price"
            min="0"
            required
            className="w-full bg-black/20 border border-purple-400/20 text-white placeholder-gray-500 rounded-xl px-4 py-3 outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

        {/* Image URL */}
        <div className="mb-7">
          <label className="block text-purple-200 font-medium mb-2">
            Course Image URL
          </label>

          <input
            type="text"
            name="image"
            value={course.image}
            onChange={handleChange}
            placeholder="Paste course image URL"
            required
            className="w-full bg-black/20 border border-purple-400/20 text-white placeholder-gray-500 rounded-xl px-4 py-3 outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

        {/* ================= LESSONS ================= */}
        <div className="border-t border-purple-500/20 pt-7 mt-2">

          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-2xl font-bold text-purple-200">
                📚 Course Lessons
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Add lesson titles and their video lectures.
              </p>
            </div>
          </div>

          {lessons.map((lesson, index) => (
            <div
              key={index}
              className="mb-5 p-5 rounded-2xl bg-black/20 border border-purple-500/20"
            >

              {/* Lesson Header */}
              <div className="flex items-center justify-between mb-4">

                <h3 className="text-lg font-semibold text-fuchsia-300">
                  Lesson {index + 1}
                </h3>

                {lessons.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLesson(index)}
                    className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-sm hover:bg-red-500/20 transition"
                  >
                    🗑 Remove
                  </button>
                )}

              </div>

              {/* Lesson Title */}
              <div className="mb-4">

                <label className="block text-purple-200 font-medium mb-2">
                  Lesson Title
                </label>

                <input
                  type="text"
                  value={lesson.title}
                  onChange={(e) =>
                    handleLessonTitleChange(
                      index,
                      e.target.value
                    )
                  }
                  placeholder={`Enter Lesson ${index + 1} title`}
                  className="w-full bg-black/20 border border-purple-400/20 text-white placeholder-gray-500 rounded-xl px-4 py-3 outline-none transition focus:border-fuchsia-500 focus:ring-2 focus:ring-purple-500/20"
                />

              </div>

              {/* Video Upload */}
              <div>

                <label className="block text-purple-200 font-medium mb-2">
                  🎥 Lesson Video
                </label>

                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) =>
                    handleVideoChange(
                      index,
                      e.target.files[0]
                    )
                  }
                  className="w-full bg-black/20 border border-purple-400/20 text-gray-300 rounded-xl px-4 py-3 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-600 file:text-white hover:file:bg-purple-500"
                />

                {lesson.video && (
                  <p className="text-green-400 text-sm mt-2">
                    ✅ Selected: {lesson.video.name}
                  </p>
                )}

              </div>

            </div>
          ))}

          {/* Add Another Lesson */}
          <button
            type="button"
            onClick={addLesson}
            className="w-full mb-7 py-3 rounded-xl border border-dashed border-purple-400/40 text-purple-300 font-semibold hover:bg-purple-500/10 hover:border-purple-400 transition"
          >
            ➕ Add Another Lesson
          </button>

        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full md:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-pink-500 text-white font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-[1.02] transition-all duration-300"
        >
          ➕ Add Course
        </button>

      </form>
    </div>
  );
}

export default AddCourse;