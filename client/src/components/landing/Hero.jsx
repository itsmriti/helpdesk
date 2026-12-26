import { useState } from "react";
import {
  ArrowRight,
  Sparkles,
  Bot,
  User,
  Headset,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";

function Hero() {
  const [escalated, setEscalated] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden
      bg-background dark:bg-darkbg
      transition-colors duration-300"
    >
      {/* Decorative background */}
      <div
        className="absolute -top-32 -right-32
        w-96 h-96 bg-purple-400/20
        rounded-full blur-3xl pointer-events-none"
      />

      <div
        className="absolute bottom-0 -left-32
        w-96 h-96 bg-blue-400/15
        rounded-full blur-3xl pointer-events-none"
      />

      {/* Main container */}
      <div
        className="relative max-w-7xl mx-auto
        px-6 lg:px-8 py-20 lg:py-32
        grid grid-cols-1 lg:grid-cols-2
        gap-16 items-center"
      >
        {/* Left section */}
        <div className="text-center lg:text-left">
          {/* AI badge */}
          <div
            className="inline-flex items-center gap-2
            bg-purple-100 dark:bg-purple-900/30
            text-purple-700 dark:text-purple-300
            px-4 py-2 rounded-full
            text-sm font-medium mb-6"
          >
            <Sparkles size={16} />
            AI-Powered Customer Support
          </div>

          {/* Heading */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl
            font-extrabold leading-tight tracking-tight
            text-slate-900 dark:text-white"
          >
            Smarter Support.
            <br />
            <span
              className="bg-linear-to-r
              from-primary to-secondary
              dark:from-violet-400 dark:to-blue-400
              bg-clip-text text-transparent"
            >
              Faster Solutions.
            </span>
          </h1>

          {/* Description */}
          <p
            className="mt-6 text-lg leading-relaxed
            text-slate-600 dark:text-slate-300
            max-w-xl mx-auto lg:mx-0"
          >
            Get instant answers with AI, create support tickets, and track every
            conversation from one simple dashboard.
          </p>

          {/* Action buttons */}
          <div
            className="mt-8 flex flex-col sm:flex-row
            gap-4 justify-center lg:justify-start"
          >
            <a
              href="#demo"
              className="inline-flex items-center
              justify-center gap-2 bg-linear-to-r
              from-primary to-secondary
              text-white px-7 py-4 rounded-xl
              font-semibold shadow-lg shadow-purple-500/20
              hover:-translate-y-1 hover:shadow-xl
              transition-all duration-300"
            >
              Try the Demo
              <ArrowRight size={20} />
            </a>

            <a
              href="#features"
              className="inline-flex items-center
              justify-center px-7 py-4 rounded-xl
              border border-slate-300 dark:border-slate-700
              text-slate-700 dark:text-white
              font-semibold hover:border-primary
              hover:text-primary dark:hover:text-violet-400
              transition-colors duration-300"
            >
              Explore Features
            </a>
          </div>

          {/* Highlights */}
          <div
            className="mt-8 flex flex-wrap gap-5
            justify-center lg:justify-start
            text-sm text-slate-600 dark:text-slate-300"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-emerald-500" />
              AI assistance
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-emerald-500" />
              Human support
            </span>
          </div>
        </div>

        {/* Right section - Chatbot preview */}
        <div
          id="demo"
          className="w-full max-w-lg mx-auto
          bg-white dark:bg-darkcard
          rounded-3xl shadow-2xl shadow-purple-500/10
          border border-slate-200 dark:border-slate-700
          overflow-hidden"
        >
          {/* Chat header */}
          <div
            className="flex items-center justify-between
            bg-linear-to-r from-primary to-secondary
            p-5 text-white"
          >
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-xl">
                <Bot size={26} />
              </div>

              <div>
                <h3 className="font-semibold">Smart Assistant</h3>

                <div className="flex items-center gap-2 text-xs">
                  <span className="w-2 h-2 bg-green-300 rounded-full" />
                  Online
                </div>
              </div>
            </div>

            <span
              className="text-xs bg-white/20
              px-3 py-1 rounded-full"
            >
              Demo
            </span>
          </div>

          {/* Chat messages */}
          <div className="p-5 sm:p-6 space-y-6">
            {/* Bot message */}
            <div className="flex items-start gap-3">
              <div
                className="bg-purple-100 dark:bg-purple-900/40
                text-primary dark:text-purple-300
                p-2 rounded-full"
              >
                <Bot size={20} />
              </div>

              <div
                className="bg-slate-100 dark:bg-slate-700
                text-slate-700 dark:text-white
                p-4 rounded-2xl rounded-tl-none
                text-sm leading-relaxed"
              >
                Hi! How can I help you today?
              </div>
            </div>

            {/* User message */}
            <div className="flex justify-end items-start gap-3">
              <div
                className="bg-primary text-white
                p-4 rounded-2xl rounded-tr-none text-sm"
              >
                I can't log in to my account.
              </div>

              <div
                className="bg-blue-100 text-blue-600
                p-2 rounded-full"
              >
                <User size={20} />
              </div>
            </div>

            {/* AI response */}
            <div className="flex items-start gap-3">
              <div
                className="bg-purple-100 dark:bg-purple-900/40
                text-primary dark:text-purple-300
                p-2 rounded-full"
              >
                <Bot size={20} />
              </div>

              <div
                className="bg-slate-100 dark:bg-slate-700
                text-slate-700 dark:text-white
                p-4 rounded-2xl rounded-tl-none
                text-sm leading-relaxed"
              >
                Try selecting Forgot Password on the login page. If you're still
                having trouble, I can connect you with our support team.
              </div>
            </div>

            {/* Escalation demo */}
            <div aria-live="polite">
              {escalated ? (
                <div
                  className="bg-emerald-50 dark:bg-emerald-900/30
                  border border-emerald-200
                  dark:border-emerald-800
                  rounded-xl p-4 text-sm"
                >
                  <div
                    className="flex items-center gap-2
                    text-emerald-700 dark:text-emerald-300
                    font-semibold"
                  >
                    <CheckCircle2 size={20} />
                    Demo Ticket #1024 Created
                  </div>

                  <p
                    className="mt-2 text-slate-600
                    dark:text-slate-300"
                  >
                    Status: Waiting for a support agent
                  </p>

                  <button
                    type="button"
                    onClick={() => setEscalated(false)}
                    className="mt-3 flex items-center gap-2
                    text-primary dark:text-violet-400
                    font-medium cursor-pointer"
                  >
                    <RotateCcw size={16} />
                    Reset Demo
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setEscalated(true)}
                  className="w-full flex items-center
                  justify-center gap-2
                  border border-purple-300
                  dark:border-purple-700
                  text-primary dark:text-purple-300
                  rounded-xl py-3 font-medium
                  hover:bg-purple-50 dark:hover:bg-purple-900/30
                  transition-colors duration-300 cursor-pointer"
                >
                  <Headset size={18} />
                  Talk to Human Support
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
