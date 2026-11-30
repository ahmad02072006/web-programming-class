import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Journey", id: "journey" },
  { label: "Contact", id: "contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const navIndicator = useRef(null);
  const navLinks = useRef([]);

  useEffect(() => {
    let scrollFrame = 0;

    function updateActiveLink() {
      scrollFrame = 0;
      const marker = window.innerHeight * 0.38;
      let activeId = navigation[0].id;

      for (const { id } of navigation) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) {
          activeId = id;
        } else if (section) {
          break;
        }
      }

      setActiveSection(activeId);
      const activeIndex = navigation.findIndex(({ id }) => id === activeId);
      const activeLink = navLinks.current[activeIndex];
      const indicator = navIndicator.current;

      if (activeLink && indicator && window.matchMedia("(min-width: 760px)").matches) {
        indicator.style.width = `${activeLink.offsetWidth}px`;
        indicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
        indicator.classList.add("is-visible");
      } else {
        indicator?.classList.remove("is-visible");
      }
    }

    function scheduleActiveLinkUpdate() {
      if (!scrollFrame) {
        scrollFrame = window.requestAnimationFrame(updateActiveLink);
      }
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("scroll", scheduleActiveLinkUpdate, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveLink);
    window.addEventListener("keydown", closeOnEscape);
    updateActiveLink();

    return () => {
      window.removeEventListener("scroll", scheduleActiveLinkUpdate);
      window.removeEventListener("resize", updateActiveLink);
      window.removeEventListener("keydown", closeOnEscape);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#home" aria-label="Ochilov Akhmadjon, home">
          <span className="brand-mark" aria-hidden="true">
            OA
          </span>
          <span className="brand-name">
            ochilov<span>.</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-nav"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>
        <nav
          className={`primary-nav${isOpen ? " is-open" : ""}`}
          id="primary-nav"
          aria-label="Main navigation"
        >
          <span className="nav-indicator" aria-hidden="true" ref={navIndicator} />
          {navigation.map(({ label, id }, index) => (
            <a
              className="nav-link"
              href={`#${id}`}
              key={id}
              ref={(element) => {
                navLinks.current[index] = element;
              }}
              aria-current={activeSection === id ? "location" : undefined}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">
          Let’s talk <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
