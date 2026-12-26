import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Headset, Menu, X, Sun, Moon, ArrowRight } from "lucide-react";
function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Close mobile menu when Escape is pressed
  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <header
      className="sticky top-0 z-50
      bg-white/90 dark:bg-darkbg/90
      backdrop-blur-md border-b
      border-slate-200 dark:border-slate-800
      transition-colors duration-300"
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <div
              className="bg-linear-to-r from-primary
              to-secondary p-2.5 rounded-xl"
            >
              <Headset size={24} className="text-white" />
            </div>

            <span
              className="text-lg sm:text-xl font-bold
              text-slate-900 dark:text-white"
            >
              Smart
              <span className="text-primary dark:text-violet-400">Desk</span>
            </span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium
                text-slate-600 dark:text-slate-300
                hover:text-primary dark:hover:text-violet-400
                transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right-side actions */}
          <div className="flex items-center gap-3">
            {/* Theme toggle */}
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? "Enable light mode" : "Enable dark mode"}
              className="p-2 rounded-full cursor-pointer
              text-slate-600 dark:text-slate-300
              hover:bg-slate-100 dark:hover:bg-slate-800
              transition-colors duration-200"
            >
              {darkMode ? <Sun size={21} /> : <Moon size={21} />}
            </button>

            {/* Login */}
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="hidden lg:block text-sm font-medium
              text-slate-700 dark:text-slate-200
              hover:text-primary cursor-pointer px-3"
            >
              Login
            </button>

            {/* Get Started */}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="hidden lg:flex items-center gap-2
              bg-linear-to-r from-primary to-secondary
              text-white px-5 py-2.5 rounded-xl
              text-sm font-semibold cursor-pointer
              hover:shadow-lg hover:-translate-y-0.5
              transition-all duration-300"
            >
              Get Started
              <ArrowRight size={17} />
            </button>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="lg:hidden p-2 cursor-pointer
              text-slate-800 dark:text-white"
            >
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        <div
          id="mobile-menu"
          className={`lg:hidden pb-6 ${menuOpen ? "block" : "hidden"}`}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-slate-700 dark:text-slate-200
                hover:text-primary font-medium py-2"
              >
                {link.name}
              </a>
            ))}

            <button
              type="button"
              onClick={() => alert("Login page coming soon!")}
              className="border border-slate-300
              dark:border-slate-700 dark:text-white
              py-3 rounded-xl font-medium cursor-pointer"
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => alert("Registration page coming soon!")}
              className="bg-linear-to-r from-primary
              to-secondary text-white py-3 rounded-xl
              font-semibold cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
