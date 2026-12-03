import uniClubImage from "../../assets/Projectsimg/uniclub-preview.webp";
import EMImgImage from "../../assets/Projectsimg/EM_img.webp";
import carsBlogImage from "../../assets/Projectsimg/carsBlog.webp";
import pharmacyImage from "../../assets/Projectsimg/pharmacy.webp";
import quizappImage from "../../assets/Projectsimg/quizapp.webp";
import mahjongHandGameImage from "../../assets/Projectsimg/mahjong-hand-game.webp";
import xoAIImage from "../../assets/Projectsimg/xo-AI.webp";
import cardmatchImage from "../../assets/Projectsimg/cardmatch.webp";
import "./Projects.css";
import { useEffect, useRef, useState } from "react";
export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      sectionRef.current
        ?.querySelectorAll(".prj-reveal")
        .forEach((el) => el.classList.add("prj-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("prj-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );

    sectionRef.current
      ?.querySelectorAll(".prj-reveal")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const [filter, setFilter] = useState("all");
  return (
    <section
      className="section projects-section"
      id="projects"
      ref={sectionRef}
    >
      <div className="wrap">
        <div className="section-head prj-header">
          <h2
            className="projects-display-title prj-reveal"
            style={{ "--d": "0ms" }}
          >
            Selected <em>projects</em>
          </h2>
          <p className="prj-reveal" style={{ "--d": "80ms" }}>
            Two deployed applications. More projects and their source code
            below.
          </p>
        </div>
        <div className="projects">
          <article className="project prj-reveal" style={{ "--d": "200ms" }}>
            <a
              className="project-media"
              href="https://insightboard-one.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open InsightBoard live website"
            >
              <div className="browser-line">
                <span className="browser-dots" aria-hidden="true">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span>insightboard-one.vercel.app</span>
                <span>Live website</span>
              </div>
              <img
                src="/refined/insightboard-dashboard.webp"
                alt="InsightBoard CRM dashboard screenshot"
                className=""
                width="1518"
                height="954"
                loading="lazy"
              />
            </a>
            <div className="project-info">
              <div className="project-title">
                <h3>InsightBoard</h3>
                <span className="project-kind">Business application</span>
              </div>
              <p>
                A CRM that brings clients, deals, project delivery, payments,
                and expenses into one workspace.
              </p>
              <div className="project-tech">
                <span>Next.js</span>
                <span>TypeScript</span>
                <span>Material UI</span>
                <span>MongoDB</span>
              </div>
              <div className="project-actions">
                <a
                  className="button cyan"
                  href="https://insightboard-one.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit website
                </a>
                <a
                  className="text-link"
                  href="https://github.com/Fadelm300/insightboard"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="icon" aria-hidden="true">
                    <use href="#github" />
                  </svg>{" "}
                  Source code
                </a>
              </div>
            </div>
          </article>
          <article className="project prj-reveal" style={{ "--d": "270ms" }}>
            <a
              className="project-media"
              href="https://uni-club-frontend.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open UniClub live website"
            >
              <div className="browser-line">
                <span className="browser-dots" aria-hidden="true">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span>uni-club-frontend.vercel.app</span>
                <span>Live website</span>
              </div>
              <img
                src={uniClubImage}
                alt="UniClub project preview"
                width={1291}
                height={766}
                loading="lazy"
              />
            </a>
            <div className="project-info">
              <div className="project-title">
                <h3>UniClub</h3>
                <span className="project-kind">University platform</span>
              </div>
              <p>
                A space for university students to share course channels, posts,
                discussions, and academic resources.
              </p>
              <div className="project-tech">
                <span>React</span>
                <span>Node.js</span>
                <span>Express</span>
                <span>MongoDB</span>
              </div>
              <div className="project-actions">
                <a
                  className="button cyan"
                  href="https://uni-club-frontend.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit website
                </a>
                <a
                  className="text-link"
                  href="https://github.com/Fadelm300/UniClub-frontend"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="icon" aria-hidden="true">
                    <use href="#github" />
                  </svg>{" "}
                  Source code
                </a>
              </div>
            </div>
          </article>
        </div>
        <details
          className="other-projects prj-reveal"
          id="other-projects"
          style={{ "--d": "180ms" }}
        >
          <summary>
            <span className="other-title">Other projects</span>
            <span className="other-count">8 projects</span>
            <span className="other-toggle" aria-hidden="true">
              +
            </span>
          </summary>
          <div
            className="project-filters"
            role="group"
            aria-label="Filter additional projects"
          >
            <button
              type="button"
              data-project-filter="all"
              onClick={() => setFilter("all")}
              aria-pressed={filter === "all"}
            >
              All
            </button>
            <button
              type="button"
              data-project-filter="application"
              onClick={() => setFilter("application")}
              aria-pressed={filter === "application"}
            >
              Applications &amp; APIs
            </button>
            <button
              type="button"
              data-project-filter="game"
              onClick={() => setFilter("game")}
              aria-pressed={filter === "game"}
            >
              Games
            </button>
          </div>
          <ul className="project-archive">
            <li
              className="archive-project"
              data-project-kind="application"
              hidden={filter !== "all" && filter !== "application"}
            >
              <div className="archive-picture">
                <img
                  src="/refined/gate-checkout.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
              </div>
              <div className="archive-content">
                <h3>Gate-E checkout</h3>
                <p>
                  PHP checkout, payment API verification, and MySQL payment
                  records.
                </p>
                <div className="archive-links">
                  <a
                    href="https://github.com/Fadelm300/gatee-checkout"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </li>
            <li
              className="archive-project"
              data-project-kind="application"
              hidden={filter !== "all" && filter !== "application"}
            >
              <div className="archive-picture">
                <img
                  src={EMImgImage}
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
              </div>
              <div className="archive-content">
                <h3>Employee Management System</h3>
                <p>
                  Employee records and JWT authentication, with Laravel and
                  CodeIgniter APIs.
                </p>
                <div className="archive-links">
                  <a
                    href="https://github.com/Fadelm300/EmployeeManagementSystem-frontend"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Front end
                  </a>
                  <a
                    href="https://github.com/Fadelm300/EmployeeManagementSystem-backend"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Laravel API
                  </a>
                  <a
                    href="https://github.com/Fadelm300/employee-api-v2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CodeIgniter API
                  </a>
                </div>
              </div>
            </li>
            <li
              className="archive-project"
              data-project-kind="application"
              hidden={filter !== "all" && filter !== "application"}
            >
              <div className="archive-picture">
                <img
                  src={carsBlogImage}
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
              </div>
              <div className="archive-content">
                <h3>Car Blogs</h3>
                <p>
                  Car articles and account features built with Node.js, Express,
                  EJS, and MongoDB.
                </p>
                <div className="archive-links">
                  <a
                    href="https://github.com/Fadelm300/Car-Blogs"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </li>
            <li
              className="archive-project"
              data-project-kind="application"
              hidden={filter !== "all" && filter !== "application"}
            >
              <div className="archive-picture">
                <img
                  src={pharmacyImage}
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
              </div>
              <div className="archive-content">
                <h3>Pharmacy Management</h3>
                <p>
                  Medicines, stock, suppliers, invoices, and sales with PHP and
                  MySQL.
                </p>
                <div className="archive-links">
                  <a
                    href="https://github.com/Fadelm300/pharmacy_489"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </li>
            <li
              className="archive-project"
              data-project-kind="game"
              hidden={filter !== "all" && filter !== "game"}
            >
              <div className="archive-picture">
                <img
                  src={quizappImage}
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
              </div>
              <div className="archive-content">
                <h3>Quiz App</h3>
                <p>A mobile quiz application built with Flutter.</p>
                <div className="archive-links">
                  <a
                    href="https://github.com/HaroonAlnhdi/Quizz_App"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </li>
            <li
              className="archive-project"
              data-project-kind="game"
              hidden={filter !== "all" && filter !== "game"}
            >
              <div className="archive-picture">
                <img
                  src={mahjongHandGameImage}
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
              </div>
              <div className="archive-content">
                <h3>Mahjong Hand Game</h3>
                <p>
                  A Mahjong hand prediction game built with Next.js and
                  TypeScript.
                </p>
                <div className="archive-links">
                  <a
                    href="https://github.com/Fadelm300/mahjong-hand-betting-game"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://fadelm300.github.io/mahjong-hand-betting-game/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live demo
                  </a>
                </div>
              </div>
            </li>
            <li
              className="archive-project"
              data-project-kind="game"
              hidden={filter !== "all" && filter !== "game"}
            >
              <div className="archive-picture">
                <img
                  src={xoAIImage}
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
              </div>
              <div className="archive-content">
                <h3>XO AI</h3>
                <p>A tic-tac-toe game.</p>
                <div className="archive-links">
                  <a
                    href="https://github.com/Fadelm300/tic-tac-toe"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://tic-tac-toe-self-six.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live demo
                  </a>
                </div>
              </div>
            </li>
            <li
              className="archive-project"
              data-project-kind="game"
              hidden={filter !== "all" && filter !== "game"}
            >
              <div className="archive-picture">
                <img
                  src={cardmatchImage}
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
              </div>
              <div className="archive-content">
                <h3>Memory Cards</h3>
                <p>A card-matching memory game.</p>
                <div className="archive-links">
                  <a
                    href="https://github.com/Fadelm300/Memory_cards_Game"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://memory-cards-game-five.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live demo
                  </a>
                </div>
              </div>
            </li>
          </ul>
          <p className="archive-status" aria-live="polite">
            {filter === "all" ? 8 : 4} projects shown
          </p>
        </details>
        <div className="github-more">
          <a
            className="text-link"
            href="https://github.com/Fadelm300?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore more on GitHub{" "}
            <svg className="icon" aria-hidden="true">
              <use href="#github" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
