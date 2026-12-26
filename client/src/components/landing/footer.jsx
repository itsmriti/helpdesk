import { Headset, ArrowUp, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Features", href: "#features" },
  { name: "How It Works", href: "#how-it-works" },
  { name: "FAQs", href: "#faq" },
  { name: "Try Demo", href: "#Demo" },
];

const supportLinks = [
  { name: "AI Chatbot Demo", href: "#demo" },
  { name: "Ticket Preview", href: "#ticket-preview" },
  { name: "Help & FAQs", href: "#faq" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-slate-50 dark:bg-slate-950
      border-t border-slate-200 dark:border-slate-800
      transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main footer content */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2
          lg:grid-cols-4 gap-12 py-16"
        >
          {/* Brand section */}
          <div className="sm:col-span-2">
            <a href="#home" className="inline-flex items-center gap-2">
              <div
                className="bg-linear-to-r
                from-primary to-secondary
                p-2.5 rounded-xl"
              >
                <Headset size={24} className="text-white" />
              </div>

              <span
                className="text-2xl font-bold
                text-slate-900 dark:text-white"
              >
                Smart
                <span className="text-primary dark:text-violet-400">Desk</span>
              </span>
            </a>

            <p
              className="mt-5 max-w-sm text-sm
              leading-relaxed text-slate-600
              dark:text-slate-400"
            >
              Smart Help Desk brings AI assistance, ticket management, and human
              support together to simplify customer service.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h3
              className="text-base font-semibold
              text-slate-900 dark:text-white mb-5"
            >
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-600
                    dark:text-slate-400
                    hover:text-primary
                    dark:hover:text-violet-400
                    transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support resources */}
          <nav aria-label="Support resources">
            <h3
              className="text-base font-semibold
              text-slate-900 dark:text-white mb-5"
            >
              Support
            </h3>

            <ul className="space-y-4">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex
                    items-center gap-1.5
                    text-sm text-slate-600
                    dark:text-slate-400
                    hover:text-primary
                    dark:hover:text-violet-400
                    transition-colors duration-200"
                  >
                    {link.name}

                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="motion-safe:group-hover:translate-x-0.5
                      transition-transform duration-200"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom footer */}
        <div
          className="border-t border-slate-200
          dark:border-slate-800 py-6
          flex flex-col sm:flex-row
          items-center justify-between gap-5"
        >
          {/* Copyright */}
          <p
            className="text-sm text-center
            text-slate-500 dark:text-slate-400"
          >
            © {currentYear} Smart Help Desk. All rights reserved.
          </p>

          {/* Back to top */}
          <a
            href="#home"
            className="group inline-flex items-center
            gap-2 text-sm font-medium
            text-primary dark:text-violet-400
            hover:text-purple-800
            dark:hover:text-purple-300
            transition-colors duration-200"
          >
            Back to top
            <span
              className="p-2 rounded-full
              bg-purple-100 dark:bg-purple-900/30
              motion-safe:group-hover:-translate-y-1
              transition-transform duration-300"
            >
              <ArrowUp size={17} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
