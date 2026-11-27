import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import { Routes, Route } from "react-router-dom";
import CourseDetails from "./pages/CourseDetails";

import Courses from "./pages/Courses";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Lightfall from "./components/Lightfall";
import ChatBoard from "./pages/ChatBoard";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import About from "./pages/About";

import Contact from "./pages/Contact";
import LearningPage from "./pages/LearningPage";
import Quiz from "./pages/Quiz";
import Certificate from "./pages/Certificate";
function App() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div className="relative min-h-screen text-white">

      {/* Lightfall Background */}
      <div className="fixed inset-0 -z-10">
        <Lightfall
          colors={
            darkMode
              ? ["#8B5CF6", "#6366F1", "#EC4899"]
              : ["#38BDF8", "#60A5FA", "#A5F3FC"]
          }
          backgroundColor={darkMode ? "#020617" : "#F8FAFC"}
          speed={0.55}
          streakCount={4}
          streakWidth={1.2}
          streakLength={1.5}
          glow={1.8}
          density={0.8}
          twinkle={1}
          zoom={3}
          backgroundGlow={0.6}
          opacity={1}
          mouseInteraction={true}
          mouseStrength={0.6}
          mouseRadius={1.2}
        />
      </div>

      <Navbar />
      {/* Pages */}
      <Routes>
        <Route
  path="/courses/:id"
  element={<CourseDetails />}
/>
  <Route path="/" element={<Home />} />
  <Route path="/courses" element={<Courses />} />
  <Route path="/Signup" element={<Signup />} />
  <Route path="/login" element={<Login />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
<Route path="/certificate" element={<Certificate />} />

<Route
  path="/courses/:id/learn"
  element={<LearningPage />}
/>
<Route path="/ai-chat" element={<ChatBoard />} />
<Route path="/quiz" element={<Quiz />} />

</Routes>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;