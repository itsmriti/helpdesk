import { useState } from "react";
import { Link } from "react-router";

import {
  Headset,
  User,
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const inputFields = [
  {
    name: "fullName",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your full name",
    icon: User,
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "you@example.com",
    icon: Mail,
    autoComplete: "email",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Create a password",
    icon: Lock,
    autoComplete: "new-password",
  },
  {
    name: "confirmPassword",
    label: "Confirm Password",
    type: "password",
    placeholder: "Confirm your password",
    icon: Lock,
    autoComplete: "new-password",
  },
];

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setError("");
    setSubmitted(false);
  };

  // Handle form submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError("");
    setSubmitted(false);

    // Validate full name
    if (formData.fullName.trim().length < 2) {
      setError("Please enter a valid full name.");
      return;
    }

    // Validate password length
    if (Array.from(formData.password).length < 15) {
      setError("Password must contain at least 15 characters.");
      return;
    }

    // Check password matching
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      // Send registration request to backend
      const response = await fetch("/api/auth/register", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      // Handle backend errors
      if (!response.ok) {
        setError(data.message || "Registration failed.");
        return;
      }

      // Successful request
      setSubmitted(true);

      // Clear form
      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch {
      setError(
        "Unable to complete the request. Check your backend connection.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen grid grid-cols-1
        lg:grid-cols-2 bg-white dark:bg-darkbg"
    >
      {/* Left section */}
      <div
        className="hidden lg:flex relative overflow-hidden
          flex-col justify-between
          bg-linear-to-br from-purple-700
          via-violet-700 to-blue-700
          p-12 xl:p-16 text-white"
      >
        {/* Decorative circles */}
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32
            w-96 h-96 rounded-full bg-white/10"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-40
            w-125 h-125 rounded-full bg-white/10"
        />

        <div
          aria-hidden="true"
          className="absolute top-1/3 right-10
            w-64 h-64 rounded-full
            bg-purple-300/20 blur-3xl"
        />

        {/* Logo */}
        <Link
          to="/"
          className="relative z-10 flex items-center
            gap-3 w-fit"
        >
          <div
            className="p-3 bg-white/20
              rounded-xl backdrop-blur-sm"
          >
            <Headset size={30} />
          </div>

          <span className="text-2xl font-bold">SmartDesk</span>
        </Link>

        {/* Introduction */}
        <div className="relative z-10 max-w-lg py-16">
          <div
            className="inline-flex items-center gap-2
              bg-white/15 border border-white/20
              rounded-full px-4 py-2 text-sm mb-6"
          >
            <Sparkles size={16} />
            AI-Powered Support
          </div>

          <h1
            className="text-4xl xl:text-5xl
              font-bold tracking-tight leading-tight"
          >
            Your support journey
            <br />
            starts here.
          </h1>

          <p
            className="mt-6 text-lg text-purple-100
              leading-relaxed"
          >
            Create your account to access intelligent assistance and manage all
            your support requests in one place.
          </p>

          {/* Benefits */}
          <div className="mt-10 space-y-5">
            {[
              "Get AI-powered assistance",
              "Create and manage support tickets",
              "Track your ticket progress",
              "Access helpful knowledge articles",
            ].map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle2 size={22} className="text-purple-200 shrink-0" />

                <span className="text-white">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <p className="relative z-10 text-sm text-purple-100">
          © {new Date().getFullYear()} Smart Help Desk.
        </p>
      </div>

      {/* Right section */}
      <div
        className="flex items-center justify-center
          px-6 py-10 sm:px-12"
      >
        <div className="w-full max-w-md">
          {/* Back to home */}
          <Link
            to="/"
            className="inline-flex items-center gap-2
              text-sm text-slate-500 dark:text-slate-400
              hover:text-primary dark:hover:text-violet-400
              transition-colors duration-200 mb-8"
          >
            <ArrowLeft size={18} />
            Back to home
          </Link>

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div
              className="p-3 rounded-xl bg-linear-to-r
                from-primary to-secondary text-white"
            >
              <Headset size={26} />
            </div>

            <span
              className="text-2xl font-bold
                text-slate-900 dark:text-white"
            >
              SmartDesk
            </span>
          </div>

          {/* Form heading */}
          <h2
            className="text-3xl sm:text-4xl font-bold
              tracking-tight text-slate-900 dark:text-white"
          >
            Create your account
          </h2>

          <p
            className="mt-3 text-slate-500
              dark:text-slate-400"
          >
            Get started with Smart Help Desk.
          </p>

          {/* Registration form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Dynamic input fields */}
            {inputFields.map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name}>
                  <label
                    htmlFor={field.name}
                    className="block text-sm font-medium
                      text-slate-700 dark:text-slate-200 mb-2"
                  >
                    {field.label}
                  </label>

                  <div className="relative">
                    <Icon
                      size={20}
                      aria-hidden="true"
                      className="absolute left-4 top-1/2
                        -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type={field.type}
                      id={field.name}
                      name={field.name}
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete}
                      value={formData[field.name]}
                      onChange={handleChange}
                      required
                      className="w-full pl-12 pr-4 py-3.5
                        rounded-xl border border-slate-300
                        dark:border-slate-600
                        bg-white dark:bg-darkcard
                        text-slate-900 dark:text-white
                        placeholder:text-slate-400
                        focus:border-primary
                        focus:ring-4 focus:ring-purple-500/15
                        focus:outline-none
                        transition-all duration-200"
                    />
                  </div>
                </div>
              );
            })}

            {/* Error message */}
            {error && (
              <p
                role="alert"
                className="text-sm text-red-700
                  dark:text-red-300 bg-red-50
                  dark:bg-red-900/30 rounded-xl p-3"
              >
                {error}
              </p>
            )}

            {/* Create account button */}
            <button
              type="submit"
              disabled={loading}
              className="group w-full flex items-center
                justify-center gap-2
                bg-linear-to-r from-primary to-secondary
                text-white py-3.5 rounded-xl
                font-semibold cursor-pointer
                shadow-lg shadow-purple-500/20
                hover:shadow-xl
                disabled:opacity-60
                disabled:cursor-not-allowed
                transition-all duration-300"
            >
              {loading ? "Creating Account..." : "Create Account"}

              {!loading && (
                <ArrowRight
                  size={20}
                  className="motion-safe:group-hover:translate-x-1
                    transition-transform duration-200"
                />
              )}
            </button>

            {/* Success message */}
            {submitted && (
              <div
                role="status"
                className="bg-emerald-50 dark:bg-emerald-900/30
                  border border-emerald-200 dark:border-emerald-700
                  rounded-xl p-4 text-center"
              >
                <p
                  className="text-sm font-medium
                    text-emerald-700 dark:text-emerald-300"
                >
                  Registration request processed.
                </p>

                <Link
                  to="/login"
                  className="inline-block mt-2
                    text-primary dark:text-violet-400
                    font-semibold hover:underline"
                >
                  Continue to Login
                </Link>
              </div>
            )}
          </form>

          {/* Login link */}
          {!submitted && (
            <p
              className="mt-8 text-center text-sm
                text-slate-600 dark:text-slate-400"
            >
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-primary
                  dark:text-violet-400 hover:underline"
              >
                Sign in
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Register;
