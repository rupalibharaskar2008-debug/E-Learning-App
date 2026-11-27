import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { ThemeContext } from "../context/ThemeContext";


// =====================================================
// QUIZ QUESTIONS
// =====================================================

const quizQuestions = [
  {
    question: "What is React?",
    options: [
      "A JavaScript library",
      "A database",
      "An operating system",
      "A programming language",
    ],
    answer: "A JavaScript library",
  },

  {
    question: "Which language is mainly used with React?",
    options: [
      "JavaScript",
      "Python",
      "Java",
      "C++",
    ],
    answer: "JavaScript",
  },

  {
    question: "Which database is commonly used in the MERN stack?",
    options: [
      "MongoDB",
      "MySQL",
      "Oracle",
      "SQLite",
    ],
    answer: "MongoDB",
  },

  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Computer Style System",
      "Creative Style Syntax",
      "Coded Style Sheet",
    ],
    answer: "Cascading Style Sheets",
  },

  {
    question: "Which technology is used for backend development in this project?",
    options: [
      "Node.js",
      "HTML",
      "CSS",
      "React",
    ],
    answer: "Node.js",
  },
];


// =====================================================
// LEARNING PAGE
// =====================================================

function LearningPage() {

  const { id } = useParams();

  const navigate = useNavigate();

  const { darkMode } = useContext(ThemeContext);


  // =====================================================
  // COURSE STATES
  // =====================================================

  const [course, setCourse] = useState(null);

  const [loading, setLoading] = useState(true);


  // =====================================================
  // LESSON STATES
  // =====================================================

  const [currentLesson, setCurrentLesson] = useState(0);

  const [completedLessons, setCompletedLessons] = useState([]);


  // =====================================================
  // QUIZ STATES
  // =====================================================

  const [showQuiz, setShowQuiz] = useState(false);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [selectedAnswer, setSelectedAnswer] = useState("");

  const [quizScore, setQuizScore] = useState(0);

  const [quizFinished, setQuizFinished] = useState(false);


  // =====================================================
  // FETCH COURSE FROM BACKEND
  // =====================================================

  useEffect(() => {

    const fetchCourse = async () => {

      try {

        const response = await axios.get(
          `http://localhost:3000/api/courses/${id}`
        );

        const data = response.data.course || response.data;

        console.log("Course received:", data);

        setCourse(data);

      } catch (error) {

        console.log("Course fetch error:", error);

      } finally {

        setLoading(false);

      }

    };

    fetchCourse();

  }, [id]);


  // =====================================================
  // LESSONS FROM MONGODB
  // =====================================================

  const lessons = course?.lessons || [];


  // =====================================================
  // MARK LESSON COMPLETE
  // =====================================================

  const markComplete = () => {

    if (!completedLessons.includes(currentLesson)) {

      setCompletedLessons((prev) => [
        ...prev,
        currentLesson,
      ]);

    }

  };


  // =====================================================
  // NEXT LESSON
  // =====================================================

  const nextLesson = () => {

    markComplete();

    if (currentLesson < lessons.length - 1) {

      setCurrentLesson((prev) => prev + 1);

    }

  };


  // =====================================================
  // PREVIOUS LESSON
  // =====================================================

  const previousLesson = () => {

    if (currentLesson > 0) {

      setCurrentLesson((prev) => prev - 1);

    }

  };


  // =====================================================
  // COURSE PROGRESS
  // =====================================================

  const progress =
    lessons.length > 0
      ? (completedLessons.length / lessons.length) * 100
      : 0;


  // =====================================================
  // START QUIZ
  // =====================================================

  const startQuiz = () => {

    setShowQuiz(true);

    setCurrentQuestion(0);

    setSelectedAnswer("");

    setQuizScore(0);

    setQuizFinished(false);

  };


  // =====================================================
  // SELECT QUIZ ANSWER
  // =====================================================

  const handleQuizAnswer = (option) => {

    setSelectedAnswer(option);

  };


  // =====================================================
  // NEXT QUIZ QUESTION
  // =====================================================

  const handleNextQuestion = () => {

    if (!selectedAnswer) {

      alert("Please select an answer!");

      return;

    }


    const questionData =
      quizQuestions[currentQuestion];


    let updatedScore = quizScore;


    if (selectedAnswer === questionData.answer) {

      updatedScore = quizScore + 1;

      setQuizScore(updatedScore);

    }


    // NEXT QUESTION

    if (
      currentQuestion <
      quizQuestions.length - 1
    ) {

      setCurrentQuestion(
        (prev) => prev + 1
      );

      setSelectedAnswer("");

    }

    // QUIZ FINISHED

    else {

      setQuizFinished(true);

    }

  };


  // =====================================================
  // GET CERTIFICATE
  // =====================================================

  const getCertificate = () => {

    navigate("/certificate", {

      state: {

        course: course,

        score: quizScore,

        total: quizQuestions.length,

      },

    });

  };


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {

    return (

      <div
        className={`min-h-screen flex items-center justify-center ${
          darkMode
            ? "bg-[#020617] text-white"
            : "bg-gray-100 text-gray-900"
        }`}
      >

        <p className="text-xl font-semibold">

          Loading course...

        </p>

      </div>

    );

  }


  // =====================================================
  // COURSE NOT FOUND
  // =====================================================

  if (!course) {

    return (

      <div className="min-h-screen flex items-center justify-center">

        <div className="text-center">

          <h2 className="text-2xl font-bold mb-4">

            Course not found

          </h2>


          <button
            onClick={() => navigate("/courses")}
            className="px-5 py-2 rounded-lg bg-purple-600 text-white"
          >

            Back to Courses

          </button>

        </div>

      </div>

    );

  }


  // =====================================================
  // NO LESSONS
  // =====================================================

  if (lessons.length === 0) {

    return (

      <div
        className={`min-h-screen p-6 ${
          darkMode
            ? "bg-[#020617] text-white"
            : "bg-gray-100 text-gray-900"
        }`}
      >

        <div className="max-w-7xl mx-auto">

          <button
            onClick={() =>
              navigate(`/courses/${id}`)
            }
            className="mb-6 px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700"
          >

            ← Back to Course

          </button>


          <div
            className={`rounded-2xl p-10 text-center ${
              darkMode
                ? "bg-[#111827]"
                : "bg-white shadow"
            }`}
          >

            <div className="text-5xl mb-4">

              🎥

            </div>


            <h1 className="text-3xl font-bold mb-3">

              {course.title}

            </h1>


            <p className="text-gray-400">

              No lessons have been added to this course yet.

            </p>


            <p className="mt-2 text-gray-400">

              Please check back later.

            </p>

          </div>

        </div>

      </div>

    );

  }


  // =====================================================
  // CURRENT VIDEO
  // =====================================================

  const currentVideo =
    lessons[currentLesson]?.video || "";


  // =====================================================
  // VIDEO URL
  // =====================================================

  const videoUrl =
    currentVideo.startsWith("http")
      ? currentVideo
      : `http://localhost:3000${currentVideo}`;


  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (

    <div
      className={`min-h-screen p-6 ${
        darkMode
          ? "bg-[#020617] text-white"
          : "bg-gray-100 text-gray-900"
      }`}
    >

      <div className="max-w-7xl mx-auto">


        {/* =================================================
            BACK BUTTON
        ================================================= */}

        <button
          onClick={() =>
            navigate(`/courses/${id}`)
          }
          className="mb-6 px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700"
        >

          ← Back to Course

        </button>


        {/* =================================================
            COURSE HEADER
        ================================================= */}

        <div
          className={`rounded-2xl p-6 mb-6 ${
            darkMode
              ? "bg-[#111827]"
              : "bg-white shadow"
          }`}
        >

          <h1 className="text-3xl font-bold mb-2">

            {course.title}

          </h1>


          <p className="text-gray-400">

            Instructor: {course.instructor}

          </p>


          {/* COURSE PROGRESS */}

          <div className="mt-5">

            <div className="flex justify-between mb-2">

              <span>

                Course Progress

              </span>


              <span>

                {Math.round(progress)}%

              </span>

            </div>


            <div className="w-full h-3 bg-gray-300 rounded-full overflow-hidden">

              <div
                className="h-full bg-purple-600 transition-all duration-500"
                style={{
                  width: `${progress}%`,
                }}
              ></div>

            </div>

          </div>

        </div>


        {/* =================================================
            COURSE COMPLETED - TAKE QUIZ
        ================================================= */}

        {completedLessons.length ===
          lessons.length &&
          !showQuiz && (

          <div
            className={`rounded-2xl p-8 mb-6 text-center ${
              darkMode
                ? "bg-[#111827]"
                : "bg-white shadow"
            }`}
          >

            <div className="text-5xl mb-4">

              🎓

            </div>


            <h2 className="text-3xl font-bold mb-3">

              Course Completed!

            </h2>


            <p className="text-gray-400 mb-6">

              You have completed all the lessons.
              Now take the quiz to get your certificate.

            </p>


            <button
              onClick={startQuiz}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:scale-105 transition"
            >

              📝 Take Quiz

            </button>

          </div>

        )}


        {/* =================================================
            QUIZ
        ================================================= */}

        {showQuiz && !quizFinished && (

          <div
            className={`rounded-2xl p-8 mb-6 ${
              darkMode
                ? "bg-[#111827]"
                : "bg-white shadow"
            }`}
          >

            {/* QUIZ HEADER */}

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-3xl font-bold">

                📝 Course Quiz

              </h2>


              <span className="text-gray-400">

                Question{" "}

                {currentQuestion + 1}

                {" "}/{" "}

                {quizQuestions.length}

              </span>

            </div>


            {/* QUIZ PROGRESS */}

            <div className="w-full h-2 bg-gray-300 rounded-full mb-8 overflow-hidden">

              <div
                className="h-full bg-gradient-to-r from-purple-600 to-pink-500 transition-all"
                style={{
                  width: `${
                    ((currentQuestion + 1) /
                      quizQuestions.length) *
                    100
                  }%`,
                }}
              ></div>

            </div>


            {/* QUESTION */}

            <h3 className="text-xl font-semibold mb-6">

              {quizQuestions[currentQuestion].question}

            </h3>


            {/* OPTIONS */}

            <div className="space-y-4">

              {quizQuestions[
                currentQuestion
              ].options.map(
                (option, index) => (

                  <button
                    key={index}
                    onClick={() =>
                      handleQuizAnswer(option)
                    }
                    className={`w-full text-left p-4 rounded-xl border transition ${
                      selectedAnswer === option
                        ? "bg-purple-600 text-white border-purple-500"
                        : darkMode
                        ? "bg-gray-800 border-gray-700 hover:bg-gray-700"
                        : "bg-gray-100 border-gray-200 hover:bg-gray-200"
                    }`}
                  >

                    {option}

                  </button>

                )
              )}

            </div>


            {/* NEXT BUTTON */}

            <button
              onClick={handleNextQuestion}
              className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:scale-[1.01] transition"
            >

              {currentQuestion ===
              quizQuestions.length - 1
                ? "Finish Quiz"
                : "Next Question →"}

            </button>

          </div>

        )}


        {/* =================================================
            QUIZ RESULT
        ================================================= */}

        {showQuiz && quizFinished && (

          <div
            className={`rounded-2xl p-10 mb-6 text-center ${
              darkMode
                ? "bg-[#111827]"
                : "bg-white shadow"
            }`}
          >

            <div className="text-6xl mb-4">

              {quizScore >= 3
                ? "🎉"
                : "📚"}

            </div>


            <h2 className="text-3xl font-bold mb-4">

              Quiz Completed

            </h2>


            {/* SCORE */}

            <div className="text-5xl font-bold text-purple-500 mb-4">

              {quizScore} / {quizQuestions.length}

            </div>


            {/* PASS */}

            {quizScore >= 3 ? (

              <>

                <h3 className="text-2xl font-bold text-green-500 mb-3">

                  Congratulations! You Passed 🎉

                </h3>


                <p className="text-gray-400 mb-6">

                  You passed the quiz and can now get your certificate.

                </p>


                <button
                  onClick={getCertificate}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:scale-105 transition"
                >

                  🏆 Get Certificate

                </button>

              </>

            ) : (

              <>

                <h3 className="text-2xl font-bold text-red-500 mb-3">

                  You Did Not Pass

                </h3>


                <p className="text-gray-400 mb-6">

                  You need at least 3 correct answers out of 5.

                </p>


                <button
                  onClick={startQuiz}
                  className="px-8 py-3 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700"
                >

                  🔄 Try Again

                </button>

              </>

            )}

          </div>

        )}


        {/* =================================================
            MAIN CONTENT
        ================================================= */}

        {!showQuiz && (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">


            {/* =================================================
                VIDEO SECTION
            ================================================= */}

            <div className="lg:col-span-2">

              <div
                className={`rounded-2xl overflow-hidden ${
                  darkMode
                    ? "bg-[#111827]"
                    : "bg-white shadow"
                }`}
              >


                {/* VIDEO */}

                <video
                  key={videoUrl}
                  controls
                  className="w-full aspect-video bg-black"
                >

                  <source
                    src={videoUrl}
                    type="video/mp4"
                  />

                  Your browser does not support video.

                </video>


                {/* LESSON DETAILS */}

                <div className="p-6">

                  <h2 className="text-2xl font-bold mb-2">

                    {lessons[currentLesson].title}

                  </h2>


                  <p className="text-gray-400 mb-5">

                    Lesson {currentLesson + 1} of{" "}

                    {lessons.length}

                  </p>


                  {/* COMPLETE BUTTON */}

                  <button
                    onClick={markComplete}
                    className={`px-5 py-2 rounded-lg mb-6 ${
                      completedLessons.includes(
                        currentLesson
                      )
                        ? "bg-green-600"
                        : "bg-purple-600"
                    } text-white`}
                  >

                    {completedLessons.includes(
                      currentLesson
                    )
                      ? "✅ Lesson Completed"
                      : "✓ Mark as Complete"}

                  </button>


                  {/* NAVIGATION */}

                  <div className="flex justify-between">

                    <button
                      onClick={previousLesson}
                      disabled={currentLesson === 0}
                      className="px-5 py-2 rounded-lg bg-gray-600 text-white disabled:opacity-40"
                    >

                      ← Previous

                    </button>


                    <button
                      onClick={nextLesson}
                      disabled={
                        currentLesson ===
                        lessons.length - 1
                      }
                      className="px-5 py-2 rounded-lg bg-purple-600 text-white disabled:opacity-40"
                    >

                      Next →

                    </button>

                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                COURSE CONTENT
            ================================================= */}

            <div
              className={`rounded-2xl p-5 h-fit ${
                darkMode
                  ? "bg-[#111827]"
                  : "bg-white shadow"
              }`}
            >

              <h2 className="text-xl font-bold mb-5">

                📚 Course Content

              </h2>


              <div className="space-y-3">

                {lessons.map(
                  (lesson, index) => (

                    <button
                      key={
                        lesson._id || index
                      }
                      onClick={() =>
                        setCurrentLesson(index)
                      }
                      className={`w-full text-left p-4 rounded-xl transition ${
                        currentLesson === index
                          ? "bg-purple-600 text-white"
                          : darkMode
                          ? "bg-gray-800 hover:bg-gray-700"
                          : "bg-gray-100 hover:bg-gray-200"
                      }`}
                    >

                      <div className="flex items-center gap-3">

                        <span className="text-xl">

                          {completedLessons.includes(
                            index
                          )
                            ? "✅"
                            : "▶️"}

                        </span>


                        <div>

                          <p className="font-semibold">

                            {index + 1}.{" "}

                            {lesson.title}

                          </p>


                          <p className="text-sm opacity-70">

                            Video Lesson

                          </p>

                        </div>

                      </div>

                    </button>

                  )
                )}

              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );

}


export default LearningPage;