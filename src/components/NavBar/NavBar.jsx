import { useState, useEffect } from "react";
const NavBar = () => {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    let frameId = null;

    const updateScrolledState = () => {
      setScrolled(window.scrollY > 20);
      const sections = [...document.querySelectorAll("main > section[id]")];
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= 150)
        .at(-1);
      if (current) setActive(current.id);
      frameId = null;
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateScrolledState);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="nav wrap">
        <a
          href="#about"
          aria-current={active === "about" ? "location" : undefined}
          className="brand"
          aria-label="Fadel Moussa home"
        >
          <img
            src="/refined/ce1d74c44ee02575.webp"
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
            href="#about"
            aria-current={active === "about" ? "location" : undefined}
          >
            About
          </a>
          <a
            href="#skills"
            aria-current={active === "skills" ? "location" : undefined}
          >
            Skills
          </a>
          <a
            href="#projects"
            aria-current={active === "projects" ? "location" : undefined}
          >
            Projects
          </a>
          <a
            href="#certifications"
            aria-current={active === "certifications" ? "location" : undefined}
          >
            Certifications
          </a>
          <a
            href="#education"
            aria-current={active === "education" ? "location" : undefined}
          >
            Education
          </a>
          <a
            href="#contactme"
            aria-current={active === "contactme" ? "location" : undefined}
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
