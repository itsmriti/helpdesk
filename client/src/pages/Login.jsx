import { useState } from "react";
import { Link } from "react-router";

import {
  Headset,
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  Bot,
  Ticket,
  CheckCircle2,
} from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);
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
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32
          w-96 h-96 bg-white/10 rounded-full"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-40
          w-125 h-125 bg-white/10 rounded-full"
        />

        <div
          aria-hidden="true"
          className="absolute top-1/3 right-10
          w-64 h-64 rounded-full
          bg-purple-300/20 blur-3xl"
        />

        {/* Brand logo */}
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

        {/* Main introduction */}
        <div className="relative z-10 max-w-lg py-16">
          <h1
            className="text-4xl xl:text-5xl
            font-bold leading-tight tracking-tight"
          >
            Great support
            <br />
            starts here.
          </h1>

          <p
            className="mt-6 text-lg text-purple-100
            leading-relaxed"
          >
            Manage your tickets, get AI-powered assistance, and stay connected
            with your support team.
          </p>

          {/* Feature list */}
          <div className="mt-12 space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/15 rounded-xl">
                <Bot size={24} />
              </div>

              <div>
                <h3 className="font-semibold">AI-Powered Assistance</h3>

                <p className="text-sm text-purple-100 mt-1">
                  Get answers to your questions.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/15 rounded-xl">
                <Ticket size={24} />
              </div>

              <div>
                <h3 className="font-semibold">Easy Ticket Management</h3>

                <p className="text-sm text-purple-100 mt-1">
                  Track every support request in one place.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/15 rounded-xl">
                <CheckCircle2 size={24} />
              </div>

              <div>
                <h3 className="font-semibold">Stay Updated</h3>

                <p className="text-sm text-purple-100 mt-1">
                  Follow your tickets through resolution.
                </p>
              </div>
            </div>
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
        px-6 py-12 sm:px-12"
      >
        <div className="w-full max-w-md">
          {/* Back to home */}
          <Link
            to="/"
            className="inline-flex items-center gap-2
            text-sm text-slate-500 dark:text-slate-400
            hover:text-primary dark:hover:text-violet-400
            transition-colors duration-200 mb-10"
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
            className="text-3xl sm:text-4xl
            font-bold tracking-tight
            text-slate-900 dark:text-white"
          >
            Welcome back!
          </h2>

          <p
            className="mt-3 text-slate-500
            dark:text-slate-400"
          >
            Sign in to your Smart Help Desk account.
          </p>

          {/* Login form */}
          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            {/* Email input */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium
                text-slate-700 dark:text-slate-200 mb-2"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={20}
                  aria-hidden="true"
                  className="absolute left-4 top-1/2
                  -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  id="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setSubmitted(false);
                  }}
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

            {/* Password input */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium
                text-slate-700 dark:text-slate-200 mb-2"
              >
                Password
              </label>

              <div className="relative">
                <Lock
                  size={20}
                  aria-hidden="true"
                  className="absolute left-4 top-1/2
                  -translate-y-1/2 text-slate-400"
                />

                <input
                  type="password"
                  id="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setSubmitted(false);
                  }}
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

            {/* Sign in button */}
            <button
              type="submit"
              className="group w-full flex items-center
              justify-center gap-2
              bg-linear-to-r from-primary to-secondary
              text-white py-3.5 rounded-xl
              font-semibold cursor-pointer
              shadow-lg shadow-purple-500/20
              hover:shadow-xl
              motion-safe:hover:-translate-y-0.5
              transition-all duration-300"
            >
              Sign In
              <ArrowRight
                size={20}
                className="motion-safe:group-hover:translate-x-1
                transition-transform duration-200"
              />
            </button>

            {/* Temporary form feedback */}
            {submitted && (
              <p
                role="status"
                className="text-sm text-center
                text-blue-700 dark:text-blue-300
                bg-blue-50 dark:bg-blue-900/30
                rounded-xl p-4"
              >
                Form submitted successfully. Authentication has not been
                connected yet.
              </p>
            )}
          </form>

          {/* Registration link */}
          <p
            className="mt-8 text-center text-sm
            text-slate-600 dark:text-slate-400"
          >
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-primary
              dark:text-violet-400 hover:underline"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
