import { useEffect, useRef } from "react";
export default function Certifications() {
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

  return (
    <section
      className="section credential-section"
      id="certifications"
      ref={sectionRef}
    >
      <div className="wrap">
        <div className="credential-head">
          <h2
            className="certifications-display-title prj-reveal"
            style={{ "--d": "0ms" }}
          >
            Certifications
          </h2>
        </div>
        <div className="credential-list">
          <div className="credential-column">
            <details
              className="credential prj-reveal"
              style={{ "--credential-order": "0", "--d": "70ms" }}
            >
              <summary>
                <img
                  src="/refined/ba1fb157870b2ec0.svg"
                  alt=""
                  className="issuer-logo"
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>
                  <span className="credential-name">
                    Docker Foundations Professional Certificate
                  </span>
                  <span className="credential-issuer">Docker, Inc</span>
                </span>
                <span className="credential-chevron" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="credential-body">
                <p>
                  Docker images, containers, Dockerfiles, volumes, networking,
                  Docker Hub, and Docker Compose.
                </p>
              </div>
            </details>
            <details
              className="credential prj-reveal"
              style={{ "--credential-order": "2", "--d": "140ms" }}
            >
              <summary>
                <img
                  src="/refined/0b44c384dac97eac.png"
                  alt=""
                  className="issuer-logo"
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>
                  <span className="credential-name">
                    Ubuntu Linux Professional Certificate
                  </span>
                  <span className="credential-issuer">Canonical</span>
                </span>
                <span className="credential-chevron" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="credential-body">
                <p>
                  The Linux command line, storage, users, permissions,
                  processes, services, RAID, and LVM.
                </p>
              </div>
            </details>
            <details
              className="credential prj-reveal"
              style={{ "--credential-order": "4", "--d": "210ms" }}
            >
              <summary>
                <img
                  src="/refined/0004cf458fc44e2e.png"
                  alt=""
                  className="issuer-logo"
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>
                  <span className="credential-name">
                    TestMu AI Software Testing Professional Certificate
                  </span>
                  <span className="credential-issuer">TestMu AI</span>
                </span>
                <span className="credential-chevron" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="credential-body">
                <p>
                  Test planning, acceptance criteria, bug reporting, exploratory
                  testing, API testing, performance testing, and security
                  testing.
                </p>
              </div>
            </details>
            <details
              className="credential prj-reveal"
              style={{ "--credential-order": "6", "--d": "280ms" }}
            >
              <summary>
                <img
                  src="/refined/fd0d16e4d8a36b1a.png"
                  alt=""
                  className="issuer-logo"
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>
                  <span className="credential-name">1 Million Prompters</span>
                  <span className="credential-issuer">
                    Dubai Future Foundation
                  </span>
                </span>
                <span className="credential-chevron" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="credential-body">
                <p>
                  Completed the 1 Million Prompters initiative in prompt
                  engineering and generative AI, delivered through the Dubai
                  Centre for Artificial Intelligence.
                </p>
              </div>
            </details>
          </div>
          <div className="credential-column">
            <details
              className="credential prj-reveal"
              style={{ "--credential-order": "1", "--d": "350ms" }}
            >
              <summary>
                <img
                  src="/refined/98cf7d6945bcf3e1.svg"
                  alt=""
                  className="issuer-logo"
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>
                  <span className="credential-name">
                    DevOps Professional Certificate
                  </span>
                  <span className="credential-issuer">PagerDuty</span>
                </span>
                <span className="credential-chevron" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="credential-body">
                <p>
                  DevOps principles, infrastructure as code, and CI/CD, with
                  examples using AWS, Terraform, Ansible, Docker, and
                  Kubernetes.
                </p>
              </div>
            </details>
            <details
              className="credential prj-reveal"
              style={{ "--credential-order": "3", "--d": "350ms" }}
            >
              <summary>
                <img
                  src="/refined/7923db83e3f9755b.svg"
                  alt=""
                  className="issuer-logo"
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>
                  <span className="credential-name">
                    Microsoft Azure Essentials Professional Certificate
                  </span>
                  <span className="credential-issuer">Microsoft</span>
                </span>
                <span className="credential-chevron" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="credential-body">
                <p>
                  Cloud computing fundamentals and the core concepts of
                  Microsoft Azure.
                </p>
              </div>
            </details>
            <details
              className="credential prj-reveal"
              style={{ "--credential-order": "5", "--d": "350ms" }}
            >
              <summary>
                <img
                  src="/refined/ed615b8fd9703863.svg"
                  alt=""
                  className="issuer-logo"
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>
                  <span className="credential-name">Apply AI at Work</span>
                  <span className="credential-issuer">OpenAI Academy</span>
                </span>
                <span className="credential-chevron" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="credential-body">
                <p>
                  Completed all three Apply AI at Work Pathway courses and
                  passed each assessment with a score of 80% or higher.
                </p>
              </div>
            </details>
            <details
              className="credential prj-reveal"
              style={{ "--credential-order": "7", "--d": "350ms" }}
            >
              <summary>
                <img
                  src="/refined/230c6a332b52a8da.svg"
                  alt=""
                  className="issuer-logo"
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>
                  <span className="credential-name">
                    Kanz AI Training Hackathon Participation Certificate
                  </span>
                  <span className="credential-issuer">Kanz</span>
                </span>
                <span className="credential-chevron" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="credential-body">
                <p>
                  Participation in the AI Training Hackathon associated with the
                  Guinness World Record event.
                </p>
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
