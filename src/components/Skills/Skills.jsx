import { useLayoutEffect, useRef, useState } from "react";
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
                <ul className="focus-skill-list">
                  <li className="sk-reveal sk-chip" style={{ "--d": "0ms" }}>
                    <img
                      src="/refined/6e7c8dade686f807.png"
                      alt=""
                      className=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                    <span>React</span>
                  </li>
                  <li className="sk-reveal sk-chip" style={{ "--d": "45ms" }}>
                    <img
                      src="/refined/02f89a57a6a02541.png"
                      alt=""
                      className=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                    <span>Next.js</span>
                  </li>
                  <li className="sk-reveal sk-chip" style={{ "--d": "90ms" }}>
                    <img
                      src="/refined/bf54869fb8ccbb13.png"
                      alt=""
                      className=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                    <span>JavaScript</span>
                  </li>
                  <li className="sk-reveal sk-chip" style={{ "--d": "135ms" }}>
                    <img
                      src="/refined/93c79d267869ac49.webp"
                      alt=""
                      className=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                    <span>TypeScript</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3>Back end</h3>
                <ul className="focus-skill-list">
                  <li className="sk-reveal sk-chip" style={{ "--d": "180ms" }}>
                    <img
                      src="/refined/b4737be9f198a05e.png"
                      alt=""
                      className=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                    <span>Node.js</span>
                  </li>
                  <li className="sk-reveal sk-chip" style={{ "--d": "225ms" }}>
                    <img
                      src="/refined/699c897bfbba594d.png"
                      alt=""
                      className=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                    <span>Express</span>
                  </li>
                  <li className="sk-reveal sk-chip" style={{ "--d": "270ms" }}>
                    <img
                      src="/refined/63eba49e14cd11c0.webp"
                      alt=""
                      className=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                    <span>PHP</span>
                  </li>
                  <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                    <img
                      src="/refined/b293960cd642537d.svg"
                      alt=""
                      className=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                    <span>Laravel</span>
                  </li>
                  <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                    <img
                      src="/refined/e891784062c784af.svg"
                      alt=""
                      className=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                    <span>CodeIgniter</span>
                  </li>
                  <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                    <img
                      src="/refined/0e5c9af0172833c5.png"
                      alt=""
                      className=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                    <span>Python</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="database-skills">
              <h3>Databases</h3>
              <ul className="focus-skill-list">
                <li className="sk-reveal sk-chip" style={{ "--d": "0ms" }}>
                  <img
                    src="/refined/7eba8b9e65041531.png"
                    alt=""
                    className=""
                    width="56"
                    height="56"
                    loading="lazy"
                  />
                  <span>MongoDB</span>
                </li>
                <li className="sk-reveal sk-chip" style={{ "--d": "45ms" }}>
                  <img
                    src="/refined/f73fa5d6b9da33fb.svg"
                    alt=""
                    className=""
                    width="56"
                    height="56"
                    loading="lazy"
                  />
                  <span>MySQL</span>
                </li>
                <li className="sk-reveal sk-chip" style={{ "--d": "90ms" }}>
                  <img
                    src="/refined/9db722280014b7af.webp"
                    alt=""
                    className=""
                    width="56"
                    height="56"
                    loading="lazy"
                  />
                  <span>PostgreSQL</span>
                </li>
              </ul>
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
            <ul className="focus-skill-list">
              <li className="sk-reveal sk-chip" style={{ "--d": "135ms" }}>
                <img
                  src="/refined/ba1fb157870b2ec0.svg"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Docker</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "180ms" }}>
                <img
                  src="/refined/9aca3c3290b76590.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>AWS</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "225ms" }}>
                <img
                  src="/refined/7923db83e3f9755b.svg"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Microsoft Azure</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "270ms" }}>
                <img
                  src="/refined/085b2b15d7065a7d.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Google Cloud</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                <img
                  src="/refined/0c9c179dbfef0df8.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Cloudflare</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                <img
                  src="/refined/2ee5787a20f2c527.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Firebase</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                <img
                  src="/refined/bea07a735a7520ec.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Heroku</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "0ms" }}>
                <img
                  src="/refined/5378a6628c9e6607.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>GitHub Actions</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "45ms" }}>
                <img
                  src="/refined/0b44c384dac97eac.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Ubuntu</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "90ms" }}>
                <img
                  src="/refined/d73649d47db02186.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Linux</span>
              </li>
            </ul>
          </div>
          <div
            className="focus-panel"
            id="focus-panel-2"
            role="tabpanel"
            tabIndex="0"
            aria-labelledby="focus-tab-2"
            hidden={active !== 2}
          >
            <ul className="focus-skill-list">
              <li className="sk-reveal sk-chip" style={{ "--d": "135ms" }}>
                <img
                  src="/refined/866b7d4963c95e53.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Postman</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "180ms" }}>
                <img
                  src="/refined/0d53a3af10cb97d4.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>JMeter</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "225ms" }}>
                <img
                  src="/refined/7e5dc2dc37d9cf2e.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Jira</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "270ms" }}>
                <img
                  src="/refined/7e3ade44c08762cc.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>API testing</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                <img
                  src="/refined/5f88a1b897630c88.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Software testing</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                <img
                  src="/refined/b76005858fb750d5.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Quality assurance</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                <img
                  src="/refined/695fc1fcd192b706.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>GitHub</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "0ms" }}>
                <img
                  src="/refined/100e9ce4ad6e8db6.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Figma</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "45ms" }}>
                <img
                  src="/refined/b81b971321ccff71.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Trello</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "90ms" }}>
                <img
                  src="/refined/59ea15af8dbf7e23.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>VS Code</span>
              </li>
            </ul>
          </div>
          <div
            className="focus-panel"
            id="focus-panel-3"
            role="tabpanel"
            tabIndex="0"
            aria-labelledby="focus-tab-3"
            hidden={active !== 3}
          >
            <ul className="focus-skill-list">
              <li className="sk-reveal sk-chip" style={{ "--d": "135ms" }}>
                <img
                  src="/refined/d6bddf492e896d51.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Angular</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "180ms" }}>
                <img
                  src="/refined/c1c08d2dc895177f.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Vue.js</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "225ms" }}>
                <img
                  src="/refined/3fe42ccb7bbcfb29.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Flutter</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "270ms" }}>
                <img
                  src="/refined/30ac16fa781786b5.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Flask</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                <img
                  src="/refined/710723249bce329e.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Unity</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                <img
                  src="/refined/57eac77693b556d7.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Android Studio</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "300ms" }}>
                <img
                  src="/refined/5adad99cca655f8e.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>XAMPP</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "0ms" }}>
                <img
                  src="/refined/8d707c2300055e70.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>phpMyAdmin</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "45ms" }}>
                <img
                  src="/refined/38f6136206b104da.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>HTML</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "90ms" }}>
                <img
                  src="/refined/da40d62f499d3cd1.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>CSS</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "135ms" }}>
                <img
                  src="/refined/1407f6e4fb93432d.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Tailwind CSS</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "180ms" }}>
                <img
                  src="/refined/67f7909e32ca9cab.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Bootstrap</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "225ms" }}>
                <img
                  src="/refined/e6241347997bc943.png"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>Django</span>
              </li>
              <li className="sk-reveal sk-chip" style={{ "--d": "270ms" }}>
                <img
                  src="/refined/7e3ade44c08762cc.webp"
                  alt=""
                  className=""
                  width="56"
                  height="56"
                  loading="lazy"
                />
                <span>REST APIs</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
