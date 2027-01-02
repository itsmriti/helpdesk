import { useEffect, useRef, useState } from "react";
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

const benefits = [
  [Bot, "AI-Powered Assistance", "Get answers to your questions."],
  [
    Ticket,
    "Easy Ticket Management",
    "Track every support request in one place.",
  ],
  [CheckCircle2, "Stay Updated", "Follow your tickets through resolution."],
];

const inputStyle =
  "w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-300 dark:border-slate-600 " +
  "bg-white dark:bg-darkcard text-slate-900 dark:text-white placeholder:text-slate-400 " +
  "focus:border-primary focus:ring-4 focus:ring-purple-500/15 focus:outline-none " +
  "transition-colors duration-200 disabled:opacity-70";

// Read JSON from Express. A missing proxy can send an HTML page instead.
async function readResponse(response) {
  if (response.status === 429) {
    throw new Error(
      "Too many attempts. Wait a few minutes before trying again.",
    );
  }
  if (response.status >= 500) {
    throw new Error(
      "Service unavailable. Check that Express and MongoDB are running.",
    );
  }
  try {
    return await response.json();
  } catch {
    throw new Error(
      "Unexpected server response. Check the Vite /api proxy and Express routes.",
    );
  }
}

// Express verifies the token. The browser uses the expiry only to schedule sign-out.
function getExpiry(token) {
  try {
    const payload = token
      .split(".")[1]
      .replaceAll("-", "+")
      .replaceAll("_", "/");
    const { exp } = JSON.parse(atob(payload));
    if (Number.isSafeInteger(exp) && exp * 1000 > Date.now()) return exp * 1000;
  } catch {
    throw new Error("The login API returned an unreadable token.");
  }
  throw new Error("Your session has expired. Please sign in again.");
}

// First check the credentials, then verify the profile through the protected API.
async function verifyLogin(email, password, signal) {
  const login = await fetch("/api/auth/login", {
    signal,
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email.trim(), password }),
  });

  if (login.status === 401) {
    throw new Error("Invalid email or password.");
  }

  const data = await readResponse(login);
  if (!login.ok || typeof data?.token !== "string" || !data.token) {
    throw new Error("Sign-in failed. Check the login API response.");
  }

  // Use the JWT in memory only. Never print it or the password.
  const profile = await fetch("/api/auth/me", {
    headers: { Authorization: "Bearer " + data.token },
    signal,
    cache: "no-store",
  });

  if (profile.status === 401) {
    throw new Error(
      "Your session could not be verified. Please sign in again.",
    );
  }

  const result = await readResponse(profile);
  if (!profile.ok || typeof result?.user?.fullName !== "string") {
    throw new Error("We couldn't load your profile. Please try again.");
  }

  return {
    user: result.user,
    token: data.token,
    expiresAt: getExpiry(data.token),
  };
}

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const pendingRequest = useRef(null);

  // Leaving this page cancels an unfinished sign-in attempt.
  useEffect(() => {
    return () => pendingRequest.current?.abort();
  }, []);

  // Clear old feedback when either field changes.
  function clearFeedback() {
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (pendingRequest.current) return;
    const controller = new AbortController();
    pendingRequest.current = controller;
    clearFeedback();
    setLoading(true);

    try {
      const session = await verifyLogin(email, password, controller.signal);
      if (!controller.signal.aborted) onLogin(session);
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(
        err instanceof TypeError
          ? "Unable to reach the API. Check that both servers are running."
          : err.message,
      );
    } finally {
      pendingRequest.current = null;
      if (!controller.signal.aborted) {
        setPassword("");
        setLoading(false);
      }
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-darkbg">
      {/* Desktop introduction */}
      <div
        className="hidden lg:flex relative overflow-hidden flex-col justify-between
        bg-linear-to-br from-purple-700 via-violet-700 to-blue-700 p-12 xl:p-16 text-white"
      >
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 w-96 h-96 bg-white/10 rounded-full"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-40 w-125 h-125 bg-white/10 rounded-full"
        />
        <div
          aria-hidden="true"
          className="absolute top-1/3 right-10 w-64 h-64 rounded-full bg-purple-300/20 blur-3xl"
        />
        <Link to="/" className="relative flex items-center gap-3 w-fit">
          <span className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <Headset size={30} aria-hidden="true" />
          </span>
          <span className="text-2xl font-bold">SmartDesk</span>
        </Link>

        <div className="relative max-w-lg py-16">
          <h1 className="text-4xl xl:text-5xl font-bold leading-tight tracking-tight">
            Great support
            <br />
            starts here.
          </h1>
          <p className="mt-6 text-lg text-purple-100 leading-relaxed">
            Manage your tickets, get AI-powered assistance, and stay connected
            with your support team.
          </p>
          <ul className="mt-12 space-y-6">
            {benefits.map(([Icon, title, text]) => (
              <li key={title} className="flex items-center gap-4">
                <div className="p-3 bg-white/15 rounded-xl">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-purple-100 mt-1">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-purple-100">
          © {new Date().getFullYear()} Smart Help Desk.
        </p>
      </div>

      {/* Sign-in form on all screen sizes */}
      <main className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-slate-500
            dark:text-slate-400 hover:text-primary dark:hover:text-violet-400 mb-10"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            Back to home
          </Link>
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="p-3 rounded-xl bg-linear-to-r from-primary to-secondary text-white">
              <Headset size={26} aria-hidden="true" />
            </div>
            <span className="text-2xl font-bold text-slate-900 dark:text-white">
              SmartDesk
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Welcome back!
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400">
            Sign in to your Smart Help Desk account.
          </p>

          <form
            onSubmit={handleSubmit}
            method="post"
            className="mt-10 space-y-6"
          >
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={20}
                  aria-hidden="true"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="username"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    clearFeedback();
                  }}
                  required
                  disabled={loading}
                  className={inputStyle}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={20}
                  aria-hidden="true"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="password"
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    clearFeedback();
                  }}
                  required
                  disabled={loading}
                  className={inputStyle}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group w-full flex items-center justify-center gap-2
              bg-linear-to-r from-primary to-secondary text-white py-3.5 rounded-xl
              font-semibold cursor-pointer shadow-lg shadow-purple-500/20
              hover:shadow-xl motion-safe:hover:-translate-y-0.5 transition-all duration-300
              disabled:opacity-60 disabled:cursor-wait"
            >
              {loading ? "Signing in…" : "Sign In"}
              <ArrowRight
                size={20}
                aria-hidden="true"
                className="motion-safe:group-hover:translate-x-1 transition-transform duration-200"
              />
            </button>

            {error && (
              <p
                role="alert"
                className="text-sm text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-900/30 rounded-xl p-4"
              >
                {error}
              </p>
            )}
          </form>

          <p className="mt-8 text-center text-sm text-slate-600 dark:text-slate-400">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-primary dark:text-violet-400 hover:underline"
            >
              Create account
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
