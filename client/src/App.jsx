import { useState, useEffect } from "react";
import { Navigate, Routes, Route } from "react-router";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

export default function App() {
  // App stays mounted while React Router changes pages.
  // Keep the session in this tab's memory. A full reload clears it.
  const [session, setSession] = useState(null);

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

  // Clear the session on expiry, including when a sleeping tab wakes up.
  useEffect(() => {
    if (!session) return;

    function checkExpiry() {
      if (Date.now() >= session.expiresAt) setSession(null);
    }

    const timer = window.setTimeout(
      checkExpiry,
      Math.max(0, session.expiresAt - Date.now()),
    );
    window.addEventListener("focus", checkExpiry);
    document.addEventListener("visibilitychange", checkExpiry);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", checkExpiry);
      document.removeEventListener("visibilitychange", checkExpiry);
    };
  }, [session]);

  // These redirects control the screen. Express still verifies protected API requests.
  return (
    <div className={darkMode ? "dark" : ""}>
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage darkMode={darkMode} setDarkMode={setDarkMode} />
          }
        />
        <Route path="/register" element={<Register />} />
        <Route
          path="/login"
          element={
            session ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login onLogin={setSession} />
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            session ? (
              <Dashboard
                user={session.user}
                token={session.token}
                onSignOut={() => setSession(null)}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </div>
  );
}
