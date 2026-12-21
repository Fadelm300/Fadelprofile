import { useEffect } from "react";
import "./App.css";
import NavBar from "./components/NavBar/NavBar.jsx";
import About from "./components/About/About.jsx";
import Skills from "./components/Skills/Skills.jsx";
import Projects from "./components/Projects/Projects.jsx";
import Certifications from "./components/Certifications/Certifications.jsx";
import Education from "./components/Education/Education.jsx";
import ContactMe from "./components/ContactMe/ContactMe.jsx";
import NotFound from "./components/NotFound/NotFound.jsx";
import Privacy from "./components/Privacy/Privacy.jsx";

export default function App() {
  const { pathname, search, hash } = window.location;
  const isPrivacy = ["/privacy", "/privacy/", "/privacy.html"].includes(
    pathname,
  );
  const isHome = ["/", "/index.html"].includes(pathname);

  useEffect(() => {
    if (isPrivacy) {
      document.title = "Privacy Policy | Fadel Moussa";
      if (pathname !== "/privacy") {
        window.history.replaceState(
          window.history.state,
          "",
          `/privacy${search}${hash}`,
        );
      }
    }
    if (hash && (isPrivacy || isHome)) {
      const frame = window.requestAnimationFrame(() => {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "instant" });
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [hash, isHome, isPrivacy, pathname, search]);

  if (!isHome && !isPrivacy) return <NotFound />;
  return (
    <>
      <svg
        className="symbol-defs"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <symbol id="code" viewBox="0 0 24 24">
          <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18" />
        </symbol>
        <symbol id="menu-icon" viewBox="0 0 24 24">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </symbol>
        <symbol id="check" viewBox="0 0 24 24">
          <path d="m5 12 4 4L19 6" />
        </symbol>
        <symbol id="mail" viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2"></rect>
          <path d="m3 7 9 6 9-6" />
        </symbol>
        <symbol id="server" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="7" rx="2"></rect>
          <rect x="3" y="14" width="18" height="7" rx="2"></rect>
          <path d="M7 6.5h1M7 17.5h1M13 6.5h4M13 17.5h4" />
        </symbol>
        <symbol id="cloud" viewBox="0 0 24 24">
          <path d="M7 18a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1-1 9Z" />
        </symbol>
        <symbol id="tools" viewBox="0 0 24 24">
          <path d="m14 6 4-4 4 4-4 4M5 22l-3-3L15 6l3 3ZM3 3l5 2-3 3ZM8 8l4 4M15 15l6 6" />
        </symbol>
        <symbol id="pin" viewBox="0 0 24 24">
          <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2"></circle>
        </symbol>
        <symbol id="github" viewBox="0 0 24 24">
          <path d="M9 19c-4 1-4-2-5-2m10 5v-4c0-1 .2-1.8-1-2 4-.5 6-2 6-6 0-1.5-.5-2.5-1-3 .2-1 .3-2-.4-3-1.2 0-2.3.5-3.3 1a12 12 0 0 0-6.6 0c-1-1-2-1-3.3-1-.7 1-.6 2-.4 3-.5.5-1 1.5-1 3 0 4 2 5.5 6 6-1 .2-1 1-1 2v4" />
        </symbol>
        <symbol id="linkedin" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="3"></rect>
          <path d="M7 10v7M7 7v.5M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
        </symbol>
      </svg>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {isPrivacy && <div id="top" />}
      <NavBar isHome={isHome} />
      {isPrivacy ? (
        <Privacy />
      ) : (
        <main id="main">
          <About />
          <div
            className="wave"
            style={{ "--from": "var(--bg)", "--to": "var(--panel)" }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
              <path
                className="wave-wide"
                d="M0 45C240 22 480 22 720 45S1200 68 1440 45L1440 90H0Z"
              />
              <path
                className="wave-narrow"
                d="M0 46C420 18 1020 74 1440 46L1440 90H0Z"
              />
            </svg>
          </div>
          <Skills />
          <div
            className="wave"
            style={{ "--from": "var(--panel)", "--to": "var(--surface)" }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
              <path
                className="wave-wide"
                d="M0 45C240 68 480 68 720 45S1200 22 1440 45L1440 90H0Z"
              />
              <path
                className="wave-narrow"
                d="M0 46C420 74 1020 18 1440 46L1440 90H0Z"
              />
            </svg>
          </div>
          <Projects />
          <div
            className="wave"
            style={{ "--from": "var(--surface)", "--to": "var(--panel)" }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
              <path
                className="wave-wide"
                d="M0 45C240 22 480 22 720 45S1200 68 1440 45L1440 90H0Z"
              />
              <path
                className="wave-narrow"
                d="M0 46C420 18 1020 74 1440 46L1440 90H0Z"
              />
            </svg>
          </div>
          <Certifications />
          <div
            className="wave"
            style={{ "--from": "var(--panel)", "--to": "var(--surface)" }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
              <path
                className="wave-wide"
                d="M0 45C240 68 480 68 720 45S1200 22 1440 45L1440 90H0Z"
              />
              <path
                className="wave-narrow"
                d="M0 46C420 74 1020 18 1440 46L1440 90H0Z"
              />
            </svg>
          </div>
          <Education />
          <div
            className="wave"
            style={{ "--from": "var(--surface)", "--to": "var(--bg)" }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
              <path
                className="wave-wide"
                d="M0 45C240 22 480 22 720 45S1200 68 1440 45L1440 90H0Z"
              />
              <path
                className="wave-narrow"
                d="M0 46C420 18 1020 74 1440 46L1440 90H0Z"
              />
            </svg>
          </div>
          <ContactMe />
        </main>
      )}
      <footer className="footer">
        <div className="wrap footer-inner">
          <span>
            © <span id="year">{new Date().getFullYear()}</span> Fadel Moussa (
            <bdi lang="ar" dir="rtl">فاضل موسى</bdi>). All rights reserved.
          </span>
          {isPrivacy ? (
            <a href="/">Back to portfolio</a>
          ) : (
            <a href="/privacy">Privacy policy</a>
          )}
          <a href={isPrivacy ? "#top" : "#about"}>Back to top</a>
        </div>
      </footer>
    </>
  );
}
