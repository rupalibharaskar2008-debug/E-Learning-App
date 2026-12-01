
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import API_URL from "../api";

function Quiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/courses/${id}`
        );

        const data = response.data.course || response.data;

        console.log("QUIZ COURSE:", data);
        console.log("QUIZ QUESTIONS:", data.quizQuestions);

        setCourse(data);
      } catch (error) {
        console.log("Quiz course error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">
          Loading Quiz...
        </h2>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">
            Course not found
          </h2>

          <button
            onClick={() => navigate("/courses")}
            className="px-5 py-2 bg-purple-600 text-white rounded-lg"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  const questions = course.quizQuestions || [];

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-3">
            Quiz Not Available
          </h2>

          <p className="text-gray-500 mb-5">
            Quiz questions have not been added for this course yet.
          </p>

          <button
            onClick={() => navigate(`/courses/${id}/learn`)}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg"
          >
            Back to Learning
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  const handleNext = () => {
    if (!selectedAnswer) {
      alert("Please select an answer.");
      return;
    }

    let newScore = score;

    if (selectedAnswer === question.answer) {
      newScore = score + 1;
      setScore(newScore);
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
    } else {
      setQuizFinished(true);
    }
  };

  const tryAgain = () => {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setQuizFinished(false);
  };

  const getCertificate = () => {
    navigate("/certificate", {
      state: {
        course: course,
        score: score,
        total: questions.length,
      },
    });
  };

  if (quizFinished) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
        <div className="bg-white w-full max-w-lg p-8 rounded-xl shadow text-center">

          <h1 className="text-3xl font-bold mb-6">
            Quiz Completed
          </h1>

          <h2 className="text-xl mb-6">
            {course.title}
          </h2>

          <p className="text-2xl mb-6">
            Your Score:{" "}
            <b>
              {score} / {questions.length}
            </b>
          </p>

          {score >= Math.ceil(questions.length * 0.6) ? (
            <>
              <p className="text-green-600 text-xl font-bold mb-6">
                Congratulations! You Passed 🎉
              </p>

              <button
                onClick={getCertificate}
                className="px-6 py-3 bg-green-600 text-white rounded-lg"
              >
                Get Certificate
              </button>
            </>
          ) : (
            <>
              <p className="text-red-600 text-xl font-bold mb-3">
                You did not pass.
              </p>

              <p className="text-gray-600 mb-6">
                You need at least 60% to pass.
              </p>

              <button
                onClick={tryAgain}
                className="px-6 py-3 bg-purple-600 text-white rounded-lg"
              >
                Try Again
              </button>
            </>
          )}

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-2">
          {course.title}
        </h1>

        <p className="text-gray-600 mb-6">
          Course Quiz
        </p>

        <div className="bg-white p-8 rounded-xl shadow">

          <p className="text-gray-500 mb-4">
            Question {currentQuestion + 1} of {questions.length}
          </p>

          <h2 className="text-xl font-semibold mb-6">
            {question.question}
          </h2>

          <div className="space-y-3">

            {question.options.map((option, index) => (
              <label
                key={index}
                className="flex items-center gap-3 p-4 border rounded-lg cursor-pointer hover:bg-gray-100"
              >

                <input
                  type="radio"
                  name="quiz-answer"
                  value={option}
                  checked={selectedAnswer === option}
                  onChange={() => setSelectedAnswer(option)}
                />

                <span>{option}</span>

              </label>
            ))}

          </div>

          <button
            onClick={handleNext}
            className="mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg"
          >
            {currentQuestion === questions.length - 1
              ? "Submit Quiz"
              : "Next Question"}
          </button>

        </div>

      </div>

    </div>
  );
}

export default Quiz;
