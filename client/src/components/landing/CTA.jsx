import { ArrowRight, Sparkles, CirclePlay } from "lucide-react";

function CTA() {
  return (
    <section
      className="py-16 lg:py-24
      bg-white dark:bg-darkbg
      transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main CTA container */}
        <div
          className="relative overflow-hidden
          rounded-3xl bg-linear-to-r
          from-purple-700 via-violet-700 to-blue-700
          px-6 py-16 sm:px-12 lg:py-20
          text-center shadow-2xl shadow-purple-500/20"
        >
          {/* Decorative circle - Top left */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -left-24
            w-72 h-72 rounded-full
            bg-white/10 pointer-events-none"
          />

          {/* Decorative circle - Bottom right */}
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -right-24
            w-96 h-96 rounded-full
            bg-white/10 pointer-events-none"
          />

          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2
            -translate-x-1/2 w-80 h-80
            bg-purple-400/20 rounded-full
            blur-3xl pointer-events-none"
          />

          {/* Main content */}
          <div className="relative z-10 max-w-3xl mx-auto">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2
              bg-white/15 border border-white/20
              backdrop-blur-sm text-white
              px-4 py-2 rounded-full
              text-sm font-medium mb-6"
            >
              <Sparkles size={16} />
              AI-Powered Support
            </div>

            {/* Heading */}
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl
              font-bold text-white
              tracking-tight leading-tight"
            >
              Experience the Future of
              <br className="hidden sm:block" /> Customer Support?
            </h2>

            {/* Description */}
            <p
              className="mt-6 text-base sm:text-lg
              text-purple-100 leading-relaxed
              max-w-2xl mx-auto"
            >
              See how Smart Help Desk brings AI assistance, ticket management,
              and human support together in one place.
            </p>

            {/* Action buttons */}
            <div
              className="mt-10 flex flex-col sm:flex-row
              items-stretch sm:items-center
              justify-center gap-4"
            >
              {/* Primary button */}
              <a
                href="#demo"
                className="group inline-flex items-center
                justify-center gap-2
                bg-white text-purple-700
                px-8 py-4 rounded-xl font-semibold
                shadow-lg hover:bg-purple-50
                motion-safe:hover:-translate-y-1
                transition-all duration-300
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white"
              >
                Try the Demo
                <ArrowRight
                  size={20}
                  className="motion-safe:group-hover:translate-x-2
                  transition-transform duration-300"
                />
              </a>

              {/* Secondary button */}
              <a
                href="#how-it-works"
                className="inline-flex items-center
                justify-center gap-2
                border border-white/60
                text-white px-8 py-4 rounded-xl
                font-semibold hover:bg-white/15
                motion-safe:hover:-translate-y-1
                transition-all duration-300
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white"
              >
                <CirclePlay size={20} />
                See How It Works
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
