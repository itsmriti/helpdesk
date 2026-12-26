import { useState } from "react";
import { ChevronDown, CircleHelp } from "lucide-react";

const faqs = [
  {
    id: 1,
    question: "What is Smart Help Desk?",
    answer:
      "Smart Help Desk is an AI-powered support management platform that helps customers get answers, create support tickets, and track their requests.",
  },
  {
    id: 2,
    question: "How does the AI chatbot work?",
    answer:
      "The AI assistant is designed to understand your questions and suggest solutions. If your issue requires additional assistance, you can request human support.",
  },
  {
    id: 3,
    question: "How can I create a support ticket?",
    answer:
      "Once the dashboard is available, you will be able to select Create Ticket, enter your issue details, choose a category and priority, and submit your request.",
  },
  {
    id: 4,
    question: "Can I track my support tickets?",
    answer:
      "The ticket dashboard will allow you to track the progress of your requests through statuses such as Open, In Progress, and Resolved.",
  },
  {
    id: 5,
    question: "Can I talk to a human support agent?",
    answer:
      "Yes. The platform is designed to let you escalate a chatbot conversation to a human support agent when you need further assistance.",
  },
  {
    id: 6,
    question: "What is the knowledge base?",
    answer:
      "The knowledge base is a collection of searchable articles, troubleshooting guides, and answers to common questions.",
  },
  {
    id: 7,
    question: "Can I use Smart Help Desk on my mobile phone?",
    answer:
      "Smart Help Desk is designed to work on desktops, tablets, and mobile devices through a responsive interface.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="py-20 lg:py-28 bg-white
      dark:bg-darkbg transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center mb-14">
          <div
            className="inline-flex items-center gap-2
            bg-purple-100 dark:bg-purple-900/30
            text-purple-700 dark:text-purple-300
            px-4 py-2 rounded-full
            text-sm font-medium mb-5"
          >
            <CircleHelp size={17} />
            FAQs
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl
            font-bold tracking-tight
            text-slate-900 dark:text-white"
          >
            Frequently Asked{" "}
            <span
              className="bg-linear-to-r
              from-primary to-secondary
              dark:from-violet-400 dark:to-blue-400
              bg-clip-text text-transparent"
            >
              Questions
            </span>
          </h2>

          <p
            className="mt-5 text-lg
            text-slate-600 dark:text-slate-300"
          >
            Find answers to common questions about Smart Help Desk.
          </p>
        </div>

        {/* FAQ accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border
                transition-colors duration-300
                ${
                  isOpen
                    ? "border-purple-300 dark:border-purple-500 bg-purple-50/50 dark:bg-purple-900/10"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-darkcard"
                }`}
              >
                {/* Question */}
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    className="w-full flex items-center
                    justify-between gap-4
                    text-left p-6 cursor-pointer
                    rounded-2xl focus-visible:outline-primary"
                  >
                    <span
                      className={`text-base sm:text-lg
                      font-semibold transition-colors
                      duration-300
                      ${
                        isOpen
                          ? "text-primary dark:text-violet-400"
                          : "text-slate-900 dark:text-white"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={22}
                      aria-hidden="true"
                      className={`shrink-0
                      text-primary dark:text-violet-400
                      motion-safe:transition-transform
                      duration-300
                      ${isOpen ? "rotate-180" : "rotate-0"}`}
                    />
                  </button>
                </h3>

                {/* Answer */}
                <div
                  id={`faq-answer-${faq.id}`}
                  aria-hidden={!isOpen}
                  className={`grid
                  motion-safe:transition-[grid-template-rows]
                  duration-300
                  ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p
                      className="px-6 pb-6
                      text-slate-600 dark:text-slate-300
                      leading-relaxed"
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
