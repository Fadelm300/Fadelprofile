import newImgImage from "../../assets/new_img.webp";
import "./About.css";
import { useEffect, useRef } from "react";
export default function About() {
  const sectionRef = useRef(null);

  // Mount-based reveal (hero is visible on load, no scroll needed)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      sectionRef.current
        ?.querySelectorAll(".mc-reveal")
        .forEach((el) => el.classList.add("mc-visible"));
      return;
    }

    // Small delay so browser has painted before animating
    const timer = setTimeout(() => {
      sectionRef.current
        ?.querySelectorAll(".mc-reveal")
        .forEach((el) => el.classList.add("mc-visible"));
    }, 80);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero wrap" id="about" ref={sectionRef}>
      <div className="hero-copy mc-left">
        <p className="hello mc-reveal" style={{ "--d": "0ms" }}>
          Hello, I’m
        </p>
        <h1 className="mc-reveal" style={{ "--d": "100ms" }}>
          Fadel
          <br />
          <em>M. Moussa</em>
        </h1>
        <p className="hero-description mc-reveal" style={{ "--d": "220ms" }}>
          A Software Engineer driven by passion, creativity, and innovation. I
          craft impactful solutions that solve real problems, inspire change,
          and contribute positively to the community turning ideas into reality
          through thoughtful design and purposeful development.
        </p>
        <div className="actions mc-reveal" style={{ "--d": "360ms" }}>
          <a
            className="button primary"
            href="https://drive.google.com/file/d/1HoUEGL0ezMzPw62TFP5BhsHSJvrxBbNo/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            View CV
          </a>
          <a className="text-link" href="#contactme">
            Get in touch{" "}
            <svg className="icon" aria-hidden="true">
              <use href="#mail" />
            </svg>
          </a>
        </div>
        <div className="stats mc-reveal" style={{ "--d": "360ms" }}>
          <div className="stat">
            <strong dir="ltr">12+</strong>
            <span>Projects built</span>
          </div>
          <div className="stat">
            <strong>420h</strong>
            <span>Bootcamp training</span>
          </div>
        </div>
      </div>
      <div className="portrait mc-right mc-reveal" style={{ "--d": "480ms" }}>
        <div className="portrait-frame">
          <img
            src={newImgImage}
            alt="Fadel M. Moussa"
            className=""
            width="600"
            height="600"
            fetchPriority="high"
          />
        </div>
        <div className="portrait-caption">
          <span>
            <svg className="icon" aria-hidden="true">
              <use href="#pin" />
            </svg>{" "}
            Based in Bahrain
          </span>
          <span>Software Engineer</span>
        </div>
      </div>
    </section>
  );
}
