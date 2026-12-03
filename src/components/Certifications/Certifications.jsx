import ubuntuImage from "../../assets/skillsIcons/ubuntu.png";
import "./Certifications.css";
import { useEffect, useRef } from "react";
const certificates = [
  {
    title: "Docker Foundations Professional Certificate",
    issuer: "Docker, Inc",
    logo: "/refined/tech-docker.svg",
    description:
      "Docker images, containers, Dockerfiles, volumes, networking, Docker Hub, and Docker Compose.",
    order: 0,
    delay: 70,
  },
  {
    title: "DevOps Professional Certificate",
    issuer: "PagerDuty",
    logo: "/refined/issuer-pagerduty.svg",
    description:
      "DevOps principles, infrastructure as code, and CI/CD, with examples using AWS, Terraform, Ansible, Docker, and Kubernetes.",
    order: 1,
    delay: 350,
  },
  {
    title: "Ubuntu Linux Professional Certificate",
    issuer: "Canonical",
    logo: ubuntuImage,
    description:
      "The Linux command line, storage, users, permissions, processes, services, RAID, and LVM.",
    order: 2,
    delay: 140,
  },
  {
    title: "Microsoft Azure Essentials Professional Certificate",
    issuer: "Microsoft",
    logo: "/refined/issuer-microsoft.svg",
    description:
      "Cloud computing fundamentals and the core concepts of Microsoft Azure.",
    order: 3,
    delay: 350,
  },
  {
    title: "TestMu AI Software Testing Professional Certificate",
    issuer: "TestMu AI",
    logo: "/refined/issuer-testmu.png",
    description:
      "Test planning, acceptance criteria, bug reporting, exploratory testing, API testing, performance testing, and security testing.",
    order: 4,
    delay: 210,
  },
  {
    title: "Apply AI at Work",
    issuer: "OpenAI Academy",
    logo: "/refined/issuer-openai.svg",
    description:
      "Completed all three Apply AI at Work Pathway courses and passed each assessment with a score of 80% or higher.",
    order: 5,
    delay: 350,
  },
  {
    title: "1 Million Prompters",
    issuer: "Dubai Future Foundation",
    logo: "/refined/issuer-dubai.png",
    description:
      "Completed the 1 Million Prompters initiative in prompt engineering and generative AI, delivered through the Dubai Centre for Artificial Intelligence.",
    order: 6,
    delay: 280,
  },
  {
    title: "Kanz AI Training Hackathon Participation Certificate",
    issuer: "Kanz",
    logo: "/refined/issuer-kanz.svg",
    description:
      "Participation in the AI Training Hackathon associated with the Guinness World Record event.",
    order: 7,
    delay: 350,
  },
];

export default function Certifications() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      sectionRef.current
        ?.querySelectorAll(".cert-reveal")
        .forEach((el) => el.classList.add("cert-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("cert-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );

    sectionRef.current
      ?.querySelectorAll(".cert-reveal")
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
            className="certifications-display-title cert-reveal"
            style={{ "--d": "0ms" }}
          >
            Certifications
          </h2>
        </div>
        <div className="credential-list">
          {[0, 1].map((column) => (
            <div className="credential-column" key={column}>
              {certificates
                .filter(({ order }) => order % 2 === column)
                .map(({ title, issuer, logo, description, order, delay }) => (
                  <details
                    key={title}
                    className="credential cert-reveal"
                    style={{ "--credential-order": order, "--d": `${delay}ms` }}
                  >
                    <summary>
                      <img
                        src={logo}
                        alt=""
                        className="issuer-logo"
                        width={56}
                        height={56}
                        loading="lazy"
                      />
                      <span>
                        <span className="credential-name">{title}</span>
                        <span className="credential-issuer">{issuer}</span>
                      </span>
                      <span className="credential-chevron" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <div className="credential-body">
                      <p>{description}</p>
                    </div>
                  </details>
                ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
