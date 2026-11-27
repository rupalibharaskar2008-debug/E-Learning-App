import { createContext, useState } from "react";

export const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(true);

  const resetAll = () => {
    setDarkMode(true);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, setDarkMode, resetAll }}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;