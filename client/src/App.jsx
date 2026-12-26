import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      console.warn("Theme preference could not be saved.");
    }
  }, [darkMode]);

  return (
    <div className={darkMode ? "dark" : ""}>
      <Routes>
        {/* Landing page */}
        <Route
          path="/"
          element={
            <LandingPage darkMode={darkMode} setDarkMode={setDarkMode} />
          }
        />

        {/* Login page */}
        <Route path="/login" element={<Login />} />

        {/* Registration page */}
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
