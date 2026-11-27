
import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const CourseContext = createContext();

export function CourseProvider({ children }) {
  const [courses, setCourses] = useState([]);

  async function fetchCourses() {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/courses"
      );

      setCourses(response.data.courses || []);
    } catch (error) {
      console.log("Error fetching courses:", error);
      setCourses([]);
    }
  }

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <CourseContext.Provider value={{ courses }}>
      {children}
    </CourseContext.Provider>
  );
}

