import GeneralAssemblyLogoImage from "../../assets/EducationIcons/General_Assembly_Logo.png";
import UniversityOfBahrainLogoImage from "../../assets/EducationIcons/University_of_Bahrain_logo.webp";
import "./Education.css";
import { useEffect, useRef } from "react";
export default function Education() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      sectionRef.current
        ?.querySelectorAll(".edu-reveal")
        .forEach((el) => el.classList.add("edu-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("edu-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    sectionRef.current
      ?.querySelectorAll(".edu-reveal")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="section education-section"
      id="education"
      ref={sectionRef}
    >
      <div className="wrap">
        <div className="section-head">
          <h2
            className="education-display-title edu-reveal"
            style={{ "--d": "80ms" }}
          >
            Education
          </h2>
        </div>
        <div className="education-list">
          <article className="education edu-reveal" style={{ "--d": "220ms" }}>
            <div className="education-logo">
              <img
                src={GeneralAssemblyLogoImage}
                alt="General Assembly"
                className=""
                width="600"
                height="600"
                loading="lazy"
              />
            </div>
            <div>
              <div className="education-meta">
                <span>General Assembly, Bahrain</span>
                <time>Jun – Sep 2024</time>
              </div>
              <h3>Software Engineering Immersive Program</h3>
              <p>
                Completed a 420-hour Software Engineering Bootcamp covering web
                development, APIs, authentication, deployment, algorithms, and
                design patterns, with hands-on experience building full-stack
                applications.
              </p>
            </div>
          </article>
          <article className="education edu-reveal" style={{ "--d": "360ms" }}>
            <div className="education-logo">
              <img
                src={UniversityOfBahrainLogoImage}
                alt="University of Bahrain"
                className=""
                width="600"
                height="600"
                loading="lazy"
              />
            </div>
            <div>
              <div className="education-meta">
                <span>
                  College of Information Technology, University of Bahrain
                </span>
                <time>Semester II, 2025</time>
              </div>
              <h3>Bachelor of Science in Computer Science</h3>
              <p>
                A foundation in computing, programming, algorithms, data
                structures, and software development principles.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
