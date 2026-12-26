import {
  Bot,
  Ticket,
  Headset,
  BookOpen,
  ChartColumn,
  Tags,
  Sparkles,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: Bot,
    title: "AI-Powered Chatbot",
    description:
      "Get instant answers to common questions with an intelligent AI support assistant.",
    color: "text-purple-600 dark:text-purple-400",
    bgColor: "bg-purple-100 dark:bg-purple-900/30",
  },
  {
    id: 2,
    icon: Ticket,
    title: "Ticket Management",
    description:
      "Create, organize, and track support tickets from submission to resolution.",
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
  },
  {
    id: 3,
    icon: Headset,
    title: "Human Support",
    description:
      "Transfer complex conversations to support agents without repeating your issue.",
    color: "text-emerald-600 dark:text-emerald-400",
    bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
  },
  {
    id: 4,
    icon: BookOpen,
    title: "Knowledge Base",
    description:
      "Find solutions independently through searchable articles, guides, and FAQs.",
    color: "text-orange-600 dark:text-orange-400",
    bgColor: "bg-orange-100 dark:bg-orange-900/30",
  },
  {
    id: 5,
    icon: ChartColumn,
    title: "Analytics & Reports",
    description:
      "Monitor ticket volume, response times, resolution rates, and team performance.",
    color: "text-pink-600 dark:text-pink-400",
    bgColor: "bg-pink-100 dark:bg-pink-900/30",
  },
  {
    id: 6,
    icon: Tags,
    title: "Smart Categorization",
    description:
      "Organize support requests by category, priority, and status for easier management.",
    color: "text-indigo-600 dark:text-indigo-400",
    bgColor: "bg-indigo-100 dark:bg-indigo-900/30",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="py-20 lg:py-28 bg-white
      dark:bg-darkbg transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className="inline-flex items-center gap-2
            bg-purple-100 dark:bg-purple-900/30
            text-purple-700 dark:text-purple-300
            px-4 py-2 rounded-full
            text-sm font-medium mb-5"
          >
            <Sparkles size={16} />
            Powerful Features
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl
            font-bold tracking-tight
            text-slate-900 dark:text-white"
          >
            Everything You Need for{" "}
            <span
              className="bg-linear-to-r
              from-primary to-secondary
              dark:from-violet-400 dark:to-blue-400
              bg-clip-text text-transparent"
            >
              Better Support
            </span>
          </h2>

          <p
            className="mt-5 text-lg leading-relaxed
            text-slate-600 dark:text-slate-300"
          >
            From quick answers to complex support requests, manage every
            customer interaction in one place.
          </p>
        </div>

        {/* Features grid */}
        <div
          className="grid grid-cols-1
          md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.id}
                className="group relative p-8
                bg-white dark:bg-darkcard
                rounded-2xl border border-slate-200
                dark:border-slate-700
                hover:border-purple-300
                dark:hover:border-purple-500
                hover:shadow-xl hover:shadow-purple-500/10
                motion-safe:hover:-translate-y-2
                transition-all duration-300"
              >
                {/* Feature icon */}
                <div
                  className={`w-14 h-14 rounded-2xl
                  flex items-center justify-center mb-6
                  ${feature.bgColor}
                  motion-safe:group-hover:scale-110
                  transition-transform duration-300`}
                >
                  <Icon
                    size={28}
                    className={feature.color}
                    aria-hidden="true"
                  />
                </div>

                {/* Feature title */}
                <h3
                  className="text-xl font-semibold
                  text-slate-900 dark:text-white mb-3"
                >
                  {feature.title}
                </h3>

                {/* Feature description */}
                <p
                  className="text-slate-600
                  dark:text-slate-300 leading-relaxed"
                >
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;
