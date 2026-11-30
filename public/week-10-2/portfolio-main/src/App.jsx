import { useEffect } from "react";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Journey from "./components/Journey.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";

export default function App() {
  useEffect(() => {
    document.body.classList.add("js-ready");
    const revealItems = document.querySelectorAll("[data-reveal]");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {
      const observer = new IntersectionObserver(
        (entries, activeObserver) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              activeObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );

      revealItems.forEach((item) => observer.observe(item));
      return () => {
        observer.disconnect();
        document.body.classList.remove("js-ready");
      };
    }

    revealItems.forEach((item) => item.classList.add("is-visible"));
    return () => document.body.classList.remove("js-ready");
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
