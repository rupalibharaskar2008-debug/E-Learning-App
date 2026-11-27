import {
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Courses from "./pages/Courses";
import AddCourse from "./pages/AddCourse";
import EditCourse from "./pages/EditCourse";
import Users from "./pages/Users";
import Dashboard from "./pages/Dashboard";
import AdminLogin from "./pages/AdminLogin";

// ========================================
// Protected Admin Routes
// ========================================
function ProtectedAdmin() {
  const isLoggedIn =
    localStorage.getItem("adminLoggedIn") === "true";

  const location = useLocation();

  // Login केलेले नसेल तर Login page वर पाठवा
  if (!isLoggedIn) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-8">
        <Routes>

          {/* Dashboard */}
          <Route
            path="/admin/dashboard"
            element={<Dashboard />}
          />

          {/* Courses */}
          <Route
            path="/courses"
            element={<Courses />}
          />

          {/* Add Course */}
          <Route
            path="/add-course"
            element={<AddCourse />}
          />

          {/* Edit Course */}
          <Route
            path="/edit-course/:id"
            element={<EditCourse />}
          />

          {/* Users */}
          <Route
            path="/users"
            element={<Users />}
          />

          {/* Unknown Admin Page */}
          <Route
            path="*"
            element={
              <Navigate
                to="/admin/dashboard"
                replace
              />
            }
          />

        </Routes>
      </main>
    </div>
  );
}

// ========================================
// Main App
// ========================================
function App() {
  return (
    <Routes>

      {/* =================================
          Admin Login - Public Route
          ================================= */}
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      {/* =================================
          All Other Admin Pages Protected
          ================================= */}
      <Route
        path="/*"
        element={<ProtectedAdmin />}
      />

    </Routes>
  );
}

export default App;