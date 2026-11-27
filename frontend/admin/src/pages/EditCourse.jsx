import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    title: "",
    description: "",
    category: "",
    instructor: "",
    duration: "",
    price: "",
    image: "",
  });

  const [lessons, setLessons] = useState([]);

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // FETCH COURSE
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/courses/${id}`
        );

        const data = response.data;

        setCourse({
          title: data.title || "",
          description: data.description || "",
          category: data.category || "",
          instructor: data.instructor || "",
          duration: data.duration || "",
          price: data.price || "",
          image: data.image || "",
        });

        setLessons(
          (data.lessons || []).map((lesson) => ({
            title: lesson.title || "",
            video: lesson.video || "",
            videoFile: null,
          }))
        );
      } catch (error) {
        console.log("Error fetching course:", error);
        alert("Failed to load course");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  // COURSE INPUT CHANGE
  const handleChange = (e) => {
    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  };

  // LESSON TITLE CHANGE
  const handleLessonTitleChange = (index, value) => {
    const updatedLessons = [...lessons];

    updatedLessons[index].title = value;

    setLessons(updatedLessons);
  };

  // VIDEO CHANGE
  const handleVideoChange = (index, file) => {
    const updatedLessons = [...lessons];

    updatedLessons[index].videoFile = file;

    setLessons(updatedLessons);
  };

  // ADD LESSON
  const addLesson = () => {
    setLessons([
      ...lessons,
      {
        title: "",
        video: "",
        videoFile: null,
      },
    ]);
  };

  // REMOVE LESSON
  const removeLesson = (index) => {
    const updatedLessons = lessons.filter(
      (_, lessonIndex) => lessonIndex !== index
    );

    setLessons(updatedLessons);
  };

  // UPDATE COURSE
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check lessons
    for (let i = 0; i < lessons.length; i++) {
      if (!lessons[i].title.trim()) {
        alert(`Please enter Lesson ${i + 1} title`);
        return;
      }

      if (!lessons[i].video && !lessons[i].videoFile) {
        alert(`Please select video for Lesson ${i + 1}`);
        return;
      }
    }

    try {
      setUpdating(true);

      const formData = new FormData();

      formData.append("title", course.title);
      formData.append("description", course.description);
      formData.append("category", course.category);
      formData.append("instructor", course.instructor);
      formData.append("duration", course.duration);
      formData.append("price", course.price);
      formData.append("image", course.image);

      // Lesson information
      const lessonData = lessons.map((lesson) => ({
        title: lesson.title,
        video: lesson.video || "",
      }));

      formData.append("lessons", JSON.stringify(lessonData));

      // New video files
      lessons.forEach((lesson) => {
        if (lesson.videoFile) {
          formData.append("lessonVideos", lesson.videoFile);
        }
      });

      const response = await axios.patch(
        `http://localhost:3000/api/courses/${id}`,
        formData
      );

      console.log(response.data);

      alert("Course updated successfully! 🎉");

      navigate("/courses");
    } catch (error) {
      console.log("Error updating course:", error);

      alert(
        error.response?.data?.message ||
          "Failed to update course"
      );
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-xl font-semibold text-purple-600">
          Loading course...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-purple-700">
          ✏️ Edit Course
        </h1>

        <p className="mt-2 text-gray-600">
          Update course information and manage lessons
        </p>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow-lg"
      >

        {/* COURSE DETAILS */}
        <h2 className="mb-6 text-2xl font-bold text-gray-800">
          📚 Course Details
        </h2>

        <div className="grid gap-5 md:grid-cols-2">

          {/* TITLE */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Course Title
            </label>

            <input
              type="text"
              name="title"
              value={course.title}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              required
            />
          </div>

          {/* INSTRUCTOR */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Instructor
            </label>

            <input
              type="text"
              name="instructor"
              value={course.instructor}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              required
            />
          </div>

          {/* CATEGORY */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Category
            </label>

            <input
              type="text"
              name="category"
              value={course.category}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              required
            />
          </div>

          {/* DURATION */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Duration
            </label>

            <input
              type="text"
              name="duration"
              value={course.duration}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              required
            />
          </div>

          {/* PRICE */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Price
            </label>

            <input
              type="number"
              name="price"
              value={course.price}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              required
            />
          </div>

          {/* IMAGE */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Image URL
            </label>

            <input
              type="text"
              name="image"
              value={course.image}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              required
            />
          </div>
        </div>

        {/* DESCRIPTION */}
        <div className="mt-5">
          <label className="mb-2 block font-semibold text-gray-700">
            Description
          </label>

          <textarea
            name="description"
            value={course.description}
            onChange={handleChange}
            rows="4"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
            required
          ></textarea>
        </div>

        {/* LESSONS */}
        <div className="mt-10">

          <div className="mb-5 flex items-center justify-between">

            <h2 className="text-2xl font-bold text-gray-800">
              🎥 Course Lessons
            </h2>

            <button
              type="button"
              onClick={addLesson}
              className="rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
            >
              + Add Lesson
            </button>

          </div>

          {lessons.length === 0 && (
            <div className="rounded-xl border-2 border-dashed border-purple-200 bg-purple-50 p-8 text-center">
              <p className="text-gray-600">
                No lessons added yet.
              </p>

              <button
                type="button"
                onClick={addLesson}
                className="mt-3 font-semibold text-purple-600"
              >
                + Add First Lesson
              </button>
            </div>
          )}

          {lessons.map((lesson, index) => (
            <div
              key={index}
              className="mb-5 rounded-xl border border-purple-200 bg-purple-50 p-5"
            >

              <div className="mb-4 flex items-center justify-between">

                <h3 className="text-lg font-bold text-purple-700">
                  Lesson {index + 1}
                </h3>

                {lessons.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeLesson(index)}
                    className="rounded-lg bg-red-100 px-4 py-2 font-semibold text-red-600 hover:bg-red-200"
                  >
                    🗑️ Remove
                  </button>
                )}

              </div>

              {/* LESSON TITLE */}
              <label className="mb-2 block font-semibold text-gray-700">
                Lesson Title
              </label>

              <input
                type="text"
                value={lesson.title}
                onChange={(e) =>
                  handleLessonTitleChange(index, e.target.value)
                }
                placeholder="Example: Introduction to React"
                className="mb-4 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              />

              {/* OLD VIDEO */}
              {lesson.video && (
                <div className="mb-4 rounded-lg bg-white p-4">
                  <p className="font-semibold text-green-600">
                    ✅ Video already uploaded
                  </p>

                  <p className="mt-1 break-all text-sm text-gray-500">
                    {lesson.video}
                  </p>
                </div>
              )}

              {/* NEW VIDEO */}
              <label className="mb-2 block font-semibold text-gray-700">
                {lesson.video
                  ? "Replace Video (optional)"
                  : "Upload Video"}
              </label>

              <input
                type="file"
                accept="video/*"
                onChange={(e) =>
                  handleVideoChange(index, e.target.files[0])
                }
                className="w-full rounded-lg border border-gray-300 bg-white p-3"
              />

              {lesson.videoFile && (
                <p className="mt-2 text-sm font-medium text-purple-600">
                  📹 {lesson.videoFile.name}
                </p>
              )}

            </div>
          ))}

        </div>

        {/* BUTTONS */}
        <div className="mt-10 flex gap-4">

          <button
            type="button"
            onClick={() => navigate("/courses")}
            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={updating}
            className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-500 px-8 py-3 font-bold text-white shadow-md transition hover:opacity-90 disabled:opacity-50"
          >
            {updating
              ? "Updating..."
              : "💾 Update Course"}
          </button>

        </div>

      </form>
    </div>
  );
}

export default EditCourse;