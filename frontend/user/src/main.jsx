import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { CourseProvider } from "./context/CourseContext";
import ThemeProvider from './context/ThemeContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <ThemeProvider>
      <CourseProvider>
         <App />
      </CourseProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
