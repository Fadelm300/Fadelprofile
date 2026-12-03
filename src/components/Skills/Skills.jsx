import reactImage from "../../assets/skillsIcons/react.png";
import nextjsImage from "../../assets/skillsIcons/nextjs.png";
import jsImage from "../../assets/skillsIcons/js.png";
import typescriptImage from "../../assets/skillsIcons/typescript.webp";
import node2Image from "../../assets/skillsIcons/node2.png";
import expressImage from "../../assets/skillsIcons/express.png";
import PHPImage from "../../assets/skillsIcons/PHP.webp";
import pythonImage from "../../assets/skillsIcons/python.png";
import mongodbImage from "../../assets/skillsIcons/mongodb.png";
import AWSImage from "../../assets/skillsIcons/AWS.png";
import googlecloudImage from "../../assets/skillsIcons/googlecloud.png";
import cloudflareImage from "../../assets/skillsIcons/cloudflare.png";
import firebaseImage from "../../assets/skillsIcons/firebase.png";
import herokuImage from "../../assets/skillsIcons/heroku.png";
import ubuntuImage from "../../assets/skillsIcons/ubuntu.png";
import linuxImage from "../../assets/skillsIcons/linux.png";
import postmanImage from "../../assets/skillsIcons/postman.webp";
import figmaImage from "../../assets/skillsIcons/figma.webp";
import vscodeImage from "../../assets/skillsIcons/vscode.webp";
import angularImage from "../../assets/skillsIcons/angular.png";
import vueImage from "../../assets/skillsIcons/vue.webp";
import flutterImage from "../../assets/skillsIcons/flutter.png";
import flaskImage from "../../assets/skillsIcons/flask.png";
import unityImage from "../../assets/skillsIcons/unity.png";
import androidstudioImage from "../../assets/skillsIcons/androidstudio.webp";
import xamppImage from "../../assets/skillsIcons/xampp.webp";
import phpmyadminImage from "../../assets/skillsIcons/phpmyadmin.png";
import html5Image from "../../assets/skillsIcons/html5.png";
import css3Image from "../../assets/skillsIcons/css3.png";
import tailwindImage from "../../assets/skillsIcons/tailwind.png";
import bootstrapImage from "../../assets/skillsIcons/bootstrap.png";
import djangoImage from "../../assets/skillsIcons/django.png";
import "./Skills.css";
import { useLayoutEffect, useRef, useState } from "react";
const frontEnd = [
  { name: "React", icon: reactImage, delay: 0 },
  { name: "Next.js", icon: nextjsImage, delay: 45 },
  { name: "JavaScript", icon: jsImage, delay: 90 },
  { name: "TypeScript", icon: typescriptImage, delay: 135 },
];

const backEnd = [
  { name: "Node.js", icon: node2Image, delay: 180 },
  { name: "Express", icon: expressImage, delay: 225 },
  { name: "PHP", icon: PHPImage, delay: 270 },
  { name: "Laravel", icon: "/refined/tech-laravel.svg", delay: 300 },
  { name: "CodeIgniter", icon: "/refined/tech-codeigniter.svg", delay: 300 },
  { name: "Python", icon: pythonImage, delay: 300 },
];

const databases = [
  { name: "MongoDB", icon: mongodbImage, delay: 0 },
  { name: "MySQL", icon: "/refined/tech-mysql.svg", delay: 45 },
  { name: "PostgreSQL", icon: "/refined/tech-postgresql.webp", delay: 90 },
];

const cloudAndDelivery = [
  { name: "Docker", icon: "/refined/tech-docker.svg", delay: 135 },
  { name: "AWS", icon: AWSImage, delay: 180 },
  {
    name: "Microsoft Azure",
    icon: "/refined/issuer-microsoft.svg",
    delay: 225,
  },
  { name: "Google Cloud", icon: googlecloudImage, delay: 270 },
  { name: "Cloudflare", icon: cloudflareImage, delay: 300 },
  { name: "Firebase", icon: firebaseImage, delay: 300 },
  { name: "Heroku", icon: herokuImage, delay: 300 },
  {
    name: "GitHub Actions",
    icon: "/refined/tool-github-actions.webp",
    delay: 0,
  },
  { name: "Ubuntu", icon: ubuntuImage, delay: 45 },
  { name: "Linux", icon: linuxImage, delay: 90 },
];

const testingAndWorkflow = [
  { name: "Postman", icon: postmanImage, delay: 135 },
  { name: "JMeter", icon: "/refined/tool-jmeter.webp", delay: 180 },
  { name: "Jira", icon: "/refined/tool-jira.webp", delay: 225 },
  { name: "API testing", icon: "/refined/tool-api-test.webp", delay: 270 },
  { name: "Software testing", icon: "/refined/tool-testing.webp", delay: 300 },
  { name: "Quality assurance", icon: "/refined/tool-qa.webp", delay: 300 },
  { name: "GitHub", icon: "/refined/tool-github.webp", delay: 300 },
  { name: "Figma", icon: figmaImage, delay: 0 },
  { name: "Trello", icon: "/refined/tool-trello.webp", delay: 45 },
  { name: "VS Code", icon: vscodeImage, delay: 90 },
];

const otherTechnologies = [
  { name: "Angular", icon: angularImage, delay: 135 },
  { name: "Vue.js", icon: vueImage, delay: 180 },
  { name: "Flutter", icon: flutterImage, delay: 225 },
  { name: "Flask", icon: flaskImage, delay: 270 },
  { name: "Unity", icon: unityImage, delay: 300 },
  { name: "Android Studio", icon: androidstudioImage, delay: 300 },
  { name: "XAMPP", icon: xamppImage, delay: 300 },
  { name: "phpMyAdmin", icon: phpmyadminImage, delay: 0 },
  { name: "HTML", icon: html5Image, delay: 45 },
  { name: "CSS", icon: css3Image, delay: 90 },
  { name: "Tailwind CSS", icon: tailwindImage, delay: 135 },
  { name: "Bootstrap", icon: bootstrapImage, delay: 180 },
  { name: "Django", icon: djangoImage, delay: 225 },
  { name: "REST APIs", icon: "/refined/tool-api-test.webp", delay: 270 },
];

function SkillList({ items }) {
  return (
    <ul className="focus-skill-list">
      {items.map(({ name, icon, delay }) => (
        <li
          key={name}
          className="sk-reveal sk-chip"
          style={{ "--d": `${delay}ms` }}
        >
          <img src={icon} alt="" width={56} height={56} loading="lazy" />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    // Reset only skill items so each tab visit replays its existing reveal.
    sectionRef.current
      ?.querySelectorAll(".focus-panel .sk-reveal")
      .forEach((el) => el.classList.remove("sk-visible"));
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      sectionRef.current
        ?.querySelectorAll(".sk-reveal")
        .forEach((el) => el.classList.add("sk-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sk-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );

    sectionRef.current
      ?.querySelectorAll(".sk-reveal")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [active]);
  const handleTabKey = (event) => {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? 3
          : (active + (event.key === "ArrowRight" ? 1 : 3)) % 4;
    setActive(next);
    document.getElementById("focus-tab-" + next)?.focus();
  };

  return (
    <section className="section skills-section" id="skills" ref={sectionRef}>
      <div className="wrap">
        <div className="section-head sk-header">
          <div className="heading-copy">
            <h2
              className="skills-display-title sk-reveal"
              style={{ "--d": "0ms" }}
            >
              Skills &amp;
              <br />
              <em>Tools</em>
            </h2>
            <p className="sk-reveal" style={{ "--d": "80ms" }}>
              React and Next.js interfaces. APIs with Node.js and PHP.
            </p>
          </div>
        </div>
        <div className="focus-skills">
          <div className="focus-tabs" role="tablist" aria-label="Skill areas">
            <button
              role="tab"
              id="focus-tab-0"
              data-focus-tab="0"
              aria-controls="focus-panel-0"
              type="button"
              aria-selected={active === 0}
              tabIndex={active === 0 ? 0 : -1}
              onClick={() => setActive(0)}
              onKeyDown={handleTabKey}
            >
              Full-stack
            </button>
            <button
              role="tab"
              id="focus-tab-1"
              data-focus-tab="1"
              aria-controls="focus-panel-1"
              type="button"
              aria-selected={active === 1}
              tabIndex={active === 1 ? 0 : -1}
              onClick={() => setActive(1)}
              onKeyDown={handleTabKey}
            >
              Cloud &amp; delivery
            </button>
            <button
              role="tab"
              id="focus-tab-2"
              data-focus-tab="2"
              aria-controls="focus-panel-2"
              type="button"
              aria-selected={active === 2}
              tabIndex={active === 2 ? 0 : -1}
              onClick={() => setActive(2)}
              onKeyDown={handleTabKey}
            >
              Testing &amp; workflow
            </button>
            <button
              role="tab"
              id="focus-tab-3"
              data-focus-tab="3"
              aria-controls="focus-panel-3"
              type="button"
              aria-selected={active === 3}
              tabIndex={active === 3 ? 0 : -1}
              onClick={() => setActive(3)}
              onKeyDown={handleTabKey}
            >
              Other technologies
            </button>
          </div>
          <div
            className="focus-panel"
            id="focus-panel-0"
            role="tabpanel"
            tabIndex="0"
            aria-labelledby="focus-tab-0"
            hidden={active !== 0}
          >
            <div className="fullstack-columns">
              <div>
                <h3>Front end</h3>
                <SkillList items={frontEnd} />
              </div>
              <div>
                <h3>Back end</h3>
                <SkillList items={backEnd} />
              </div>
            </div>
            <div className="database-skills">
              <h3>Databases</h3>
              <SkillList items={databases} />
            </div>
          </div>
          <div
            className="focus-panel"
            id="focus-panel-1"
            role="tabpanel"
            tabIndex="0"
            aria-labelledby="focus-tab-1"
            hidden={active !== 1}
          >
            <SkillList items={cloudAndDelivery} />
          </div>
          <div
            className="focus-panel"
            id="focus-panel-2"
            role="tabpanel"
            tabIndex="0"
            aria-labelledby="focus-tab-2"
            hidden={active !== 2}
          >
            <SkillList items={testingAndWorkflow} />
          </div>
          <div
            className="focus-panel"
            id="focus-panel-3"
            role="tabpanel"
            tabIndex="0"
            aria-labelledby="focus-tab-3"
            hidden={active !== 3}
          >
            <SkillList items={otherTechnologies} />
          </div>
        </div>
      </div>
    </section>
  );
}
