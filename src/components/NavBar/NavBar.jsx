import "./Navbar.css";
import { useState, useEffect } from "react";
const NavBar = ({ isHome }) => {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    let frameId = null;
    let disposed = false;
    const sections = [...document.querySelectorAll("main > section[id]")];

    const updateScrolledState = () => {
      frameId = null;
      setScrolled(window.scrollY > 20);
      const viewportBottom = window.innerHeight;
      const viewportTop =
        document.querySelector(".site-header")?.getBoundingClientRect()
          .bottom ?? 0;
      let current = sections[0];
      let largestVisibleArea = 0;

      for (const section of sections) {
        const bounds = section.getBoundingClientRect();
        const visibleArea = Math.max(
          0,
          Math.min(bounds.bottom, viewportBottom) -
            Math.max(bounds.top, viewportTop),
        );
        if (visibleArea > largestVisibleArea) {
          largestVisibleArea = visibleArea;
          current = section;
        }
      }

      if (
        window.scrollY > 0 &&
        window.scrollY + viewportBottom >=
          document.documentElement.scrollHeight - 2
      ) {
        current = sections.at(-1);
      }
      if (current) setActive(current.id);
    };

    const scheduleUpdate = () => {
      if (!disposed && frameId === null) {
        frameId = window.requestAnimationFrame(updateScrolledState);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("load", scheduleUpdate);
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    sections.forEach((section) => resizeObserver.observe(section));
    document.fonts?.ready.then(scheduleUpdate);

    return () => {
      disposed = true;
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      window.removeEventListener("load", scheduleUpdate);
      resizeObserver.disconnect();
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="nav wrap">
        <a
          href={`${isHome ? "" : "/"}#about`}
          aria-current={isHome && active === "about" ? "location" : undefined}
          className="brand"
          aria-label="Fadel Moussa home"
        >
          <img
            src="/fadel-logo.webp"
            alt=""
            className=""
            width="600"
            height="600"
          />
          <span>Fadel Moussa</span>
        </a>
        <nav
          id="navigation"
          aria-label="Main navigation"
          className={`nav-links${open ? " open" : ""}`}
          onClick={closeMenu}
        >
          <a
            href={`${isHome ? "" : "/"}#about`}
            aria-current={isHome && active === "about" ? "location" : undefined}
          >
            About
          </a>
          <a
            href={`${isHome ? "" : "/"}#skills`}
            aria-current={
              isHome && active === "skills" ? "location" : undefined
            }
          >
            Skills
          </a>
          <a
            href={`${isHome ? "" : "/"}#projects`}
            aria-current={
              isHome && active === "projects" ? "location" : undefined
            }
          >
            Projects
          </a>
          <a
            href={`${isHome ? "" : "/"}#certifications`}
            aria-current={
              isHome && active === "certifications" ? "location" : undefined
            }
          >
            Certifications
          </a>
          <a
            href={`${isHome ? "" : "/"}#education`}
            aria-current={
              isHome && active === "education" ? "location" : undefined
            }
          >
            Education
          </a>
          <a
            href={`${isHome ? "" : "/"}#contactme`}
            aria-current={
              isHome && active === "contactme" ? "location" : undefined
            }
          >
            Contact
          </a>
        </nav>
        <div className="nav-social">
          <a
            href="https://github.com/Fadelm300"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <svg className="icon" aria-hidden="true">
              <use href="#github" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/fadel-mohammad-b70662151"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <svg className="icon" aria-hidden="true">
              <use href="#linkedin" />
            </svg>
          </a>
        </div>
        <button
          className="menu"
          aria-label="Open navigation"
          aria-controls="navigation"
          onClick={toggleMenu}
          aria-expanded={open}
        >
          <svg className="icon" aria-hidden="true">
            <use href="#menu-icon" />
          </svg>
        </button>
      </div>
    </header>
  );
};
export default NavBar;
