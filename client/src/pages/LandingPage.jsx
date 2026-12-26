import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import FAQ from "../components/landing/FAQ";
import CTA from "../components/landing/CTA";
import Footer from "../components/landing/footer";

function LandingPage({ darkMode, setDarkMode }) {
  return (
    <div
      className="min-h-screen bg-white dark:bg-darkbg
      transition-colors duration-300"
    >
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default LandingPage;
