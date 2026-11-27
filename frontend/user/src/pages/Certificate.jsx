import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";

function Certificate() {
  const location = useLocation();
  const navigate = useNavigate();

  const { course, score, total } = location.state || {};

  const [studentName, setStudentName] = useState("");

  if (!course) {
    navigate("/courses");
    return null;
  }

  const percentage = Math.round((score / total) * 100);

  const downloadCertificate = () => {
    if (!studentName.trim()) {
      alert("Please enter your name.");
      return;
    }

    const doc = new jsPDF("landscape", "mm", "a4");

    const width = doc.internal.pageSize.getWidth();
    const height = doc.internal.pageSize.getHeight();

    // Outer border
    doc.setLineWidth(2);
    doc.rect(10, 10, width - 20, height - 20);

    // Inner border
    doc.setLineWidth(0.5);
    doc.rect(15, 15, width - 30, height - 30);

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(30);

    doc.text(
      "CERTIFICATE OF COMPLETION",
      width / 2,
      45,
      { align: "center" }
    );

    // LearnHub
    doc.setFontSize(18);

    doc.text(
      "LearnHub",
      width / 2,
      60,
      { align: "center" }
    );

    // Text
    doc.setFont("helvetica", "normal");
    doc.setFontSize(16);

    doc.text(
      "This certificate is proudly presented to",
      width / 2,
      82,
      { align: "center" }
    );

    // Student Name
    doc.setFont("helvetica", "bold");
    doc.setFontSize(26);

    doc.text(
      studentName,
      width / 2,
      102,
      { align: "center" }
    );

    // Course text
    doc.setFont("helvetica", "normal");
    doc.setFontSize(16);

    doc.text(
      "for successfully completing the course",
      width / 2,
      120,
      { align: "center" }
    );

    // Course name
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);

    doc.text(
      course.title,
      width / 2,
      140,
      { align: "center" }
    );

    // Score
    doc.setFont("helvetica", "normal");
    doc.setFontSize(15);

    doc.text(
      `Quiz Score: ${score} / ${total} (${percentage}%)`,
      width / 2,
      158,
      { align: "center" }
    );

    // Date
    const date = new Date().toLocaleDateString();

    doc.text(
      `Date: ${date}`,
      width / 2,
      172,
      { align: "center" }
    );

    // Footer
    doc.setFontSize(12);

    doc.text(
      "LearnHub | Online Education",
      width / 2,
      190,
      { align: "center" }
    );

    // Download
    doc.save(`${studentName}-${course.title}-Certificate.pdf`);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-3xl p-8 rounded-xl shadow-lg">

        <h1 className="text-3xl font-bold text-purple-700 text-center mb-3">
          Certificate of Completion
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Congratulations! You passed the course quiz.
        </p>

        {/* Name Input */}

        <div className="mb-6">

          <label className="block font-semibold mb-2">
            Enter Your Name
          </label>

          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
          />

        </div>

        {/* Certificate Preview */}

        <div className="border-4 border-purple-500 rounded-lg p-8 text-center">

          <p className="text-gray-600">
            This certificate is proudly presented to
          </p>

          <h2 className="text-3xl font-bold text-gray-800 my-4">
            {studentName || "Your Name"}
          </h2>

          <p className="text-gray-600">
            for successfully completing the course
          </p>

          <h3 className="text-2xl font-bold text-purple-700 mt-4">
            {course.title}
          </h3>

          <p className="mt-5">
            Quiz Score:{" "}
            <b>
              {score} / {total}
            </b>
          </p>

          <p>
            Percentage: <b>{percentage}%</b>
          </p>

          <p className="text-gray-500 mt-4">
            Date: {new Date().toLocaleDateString()}
          </p>

          <p className="text-sm text-gray-500 mt-5">
            LearnHub | Online Education
          </p>

        </div>

        {/* Download Button */}

        <div className="text-center mt-7">

          <button
            onClick={downloadCertificate}
            className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Download Certificate
          </button>

        </div>

        <div className="text-center mt-4">

          <button
            onClick={() => navigate("/courses")}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg"
          >
            Back to Courses
          </button>

        </div>

      </div>

    </div>
  );
}

export default Certificate;