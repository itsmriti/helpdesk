import { useState } from "react";
import {
  Ticket,
  Headset,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Clock,
  User,
} from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Submit Your Issue",
    description:
      "Describe your problem and create a support ticket in a few simple steps.",
    icon: Ticket,
    status: "Open",
    statusColor:
      "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
    message:
      "Your support ticket has been created successfully. Our team will review it shortly.",
    time: "10:00 AM",
  },
  {
    id: 2,
    title: "Get Assistance",
    description:
      "Receive AI-powered suggestions or connect with a human support agent.",
    icon: Headset,
    status: "In Progress",
    statusColor:
      "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    message:
      "A support agent is reviewing your account and helping you restore access.",
    time: "10:05 AM",
  },
  {
    id: 3,
    title: "Resolve & Close",
    description:
      "Confirm that your issue is resolved and close your support ticket.",
    icon: CheckCircle2,
    status: "Resolved",
    statusColor:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    message:
      "Your account access has been restored. Thank you for contacting Smart Help Desk.",
    time: "10:15 AM",
  },
];

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const currentStep = steps[activeStep];

  const CurrentIcon = currentStep.icon;

  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-28
      bg-background dark:bg-slate-950
      transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2
            bg-purple-100 dark:bg-purple-900/30
            text-purple-700 dark:text-purple-300
            px-4 py-2 rounded-full
            text-sm font-medium mb-5"
          >
            <Sparkles size={16} />
            Simple Process
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl
            font-bold tracking-tight
            text-slate-900 dark:text-white"
          >
            How It{" "}
            <span
              className="bg-linear-to-r
              from-primary to-secondary
              dark:from-violet-400 dark:to-blue-400
              bg-clip-text text-transparent"
            >
              Works
            </span>
          </h2>

          <p
            className="mt-5 text-lg
            text-slate-600 dark:text-slate-300"
          >
            Get the help you need in three simple steps.
          </p>
        </div>

        {/* Main layout */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2
          gap-16 items-center"
        >
          {/* Left side - Interactive steps */}
          <div className="relative">
            {/* Connecting line */}
            <div
              className="absolute left-6 top-6 bottom-6
              w-0.5 bg-purple-200 dark:bg-slate-700"
              aria-hidden="true"
            />

            <div className="space-y-10">
              {steps.map((step, index) => (
                <button
                  type="button"
                  key={step.id}
                  onClick={() => setActiveStep(index)}
                  aria-pressed={activeStep === index}
                  aria-controls="ticket-preview"
                  className="relative flex items-start
                  gap-5 w-full text-left cursor-pointer
                  group rounded-xl"
                >
                  {/* Step number */}
                  <span
                    className={`flex items-center justify-center
                    w-12 h-12 rounded-full shrink-0
                    font-bold text-lg transition-all duration-300
                    ${
                      activeStep === index
                        ? "bg-primary text-white shadow-lg shadow-purple-500/30"
                        : "bg-white dark:bg-darkcard border-2 border-purple-200 dark:border-slate-600 text-primary dark:text-purple-300"
                    }`}
                  >
                    0{step.id}
                  </span>

                  {/* Step content */}
                  <span className="block pt-1">
                    <span
                      className={`block text-xl font-semibold mb-2
                      transition-colors duration-300
                      ${
                        activeStep === index
                          ? "text-primary dark:text-violet-400"
                          : "text-slate-900 dark:text-white"
                      }`}
                    >
                      {step.title}
                    </span>

                    <span
                      className="block text-slate-600
                      dark:text-slate-300 leading-relaxed"
                    >
                      {step.description}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right side - Ticket preview */}
          <div
            id="ticket-preview"
            className="bg-white dark:bg-darkcard
            border border-slate-200 dark:border-slate-700
            rounded-3xl shadow-xl shadow-purple-500/10
            p-6 sm:p-8"
          >
            {/* Preview label */}
            <div className="flex items-center justify-between mb-6">
              <span
                className="text-sm font-medium
                text-slate-500 dark:text-slate-400"
              >
                Ticket Preview
              </span>

              <span
                className="text-xs font-medium
                text-primary dark:text-violet-400"
              >
                Step {activeStep + 1} of {steps.length}
              </span>
            </div>

            {/* Progress bar */}
            <div
              className="h-2 rounded-full
              bg-slate-100 dark:bg-slate-700
              overflow-hidden mb-8"
            >
              <div
                className="h-full rounded-full
                bg-linear-to-r from-primary to-secondary
                motion-safe:transition-all duration-500"
                style={{
                  width: `${((activeStep + 1) / steps.length) * 100}%`,
                }}
              />
            </div>

            {/* Ticket header */}
            <div
              className="flex items-center
              justify-between gap-3 mb-5"
            >
              <div className="flex items-center gap-3">
                <div
                  className="p-3 rounded-xl
                  bg-purple-100 dark:bg-purple-900/40
                  text-primary dark:text-purple-300"
                >
                  <CurrentIcon size={24} />
                </div>

                <span
                  className="font-semibold text-slate-900
                  dark:text-white"
                >
                  #1024
                </span>
              </div>

              <span
                className={`px-3 py-1.5 rounded-full
                text-xs font-semibold ${currentStep.statusColor}`}
              >
                {currentStep.status}
              </span>
            </div>

            {/* Ticket information */}
            <h3
              className="text-xl font-bold
              text-slate-900 dark:text-white mb-4"
            >
              Unable to log in to my account
            </h3>

            <div
              className="flex flex-wrap gap-5 text-sm
              text-slate-500 dark:text-slate-400 mb-6"
            >
              <span className="flex items-center gap-2">
                <User size={16} />
                Customer
              </span>

              <span className="flex items-center gap-2">
                <Clock size={16} />
                {currentStep.time}
              </span>
            </div>

            {/* Dynamic message */}
            <div
              aria-live="polite"
              className="bg-slate-50 dark:bg-slate-800
              rounded-2xl p-5 mb-6"
            >
              <p
                className="text-sm leading-relaxed
                text-slate-600 dark:text-slate-300"
              >
                {currentStep.message}
              </p>
            </div>

            {/* Next step button */}
            <button
              type="button"
              onClick={() => setActiveStep((activeStep + 1) % steps.length)}
              className="w-full flex items-center
              justify-center gap-2 bg-primary
              hover:bg-purple-700 text-white
              py-3 rounded-xl font-semibold
              cursor-pointer transition-colors duration-300"
            >
              {activeStep === steps.length - 1 ? "Restart Demo" : "Next Step"}

              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
