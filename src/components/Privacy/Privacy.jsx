import "./Privacy.css";

const policySections = [
  ["policy-0", "Information collected"],
  ["policy-1", "How it is used"],
  ["policy-2", "Delivery and storage"],
  ["policy-3", "Sharing"],
  ["policy-4", "Cookies"],
  ["policy-5", "Security and choices"],
  ["policy-6", "External links and updates"],
];

export default function Privacy() {
  return (
    <main id="main" className="privacy-main wrap">
      <div className="privacy-hero">
        <h1>Privacy policy</h1>
        <p>
          How information submitted through the portfolio contact form is
          handled.
        </p>
        <div className="privacy-meta">Effective 21 July 2026</div>
      </div>
      <div className="privacy-layout">
        <nav className="privacy-nav" aria-label="Privacy policy contents">
          {policySections.map(([id, title]) => (
            <a key={id} href={`#${id}`}>
              {title}
            </a>
          ))}
          <a href="/#contactme">Back to contact</a>
        </nav>
        <div>
          <section className="policy-section" id="policy-0">
            <h2>Information collected</h2>
            <p>
              The form collects your name, email address, optional phone number,
              and message. An IP address may be processed temporarily to limit
              spam and repeated submissions.
            </p>
          </section>
          <section className="policy-section" id="policy-1">
            <h2>How it is used</h2>
            <p>
              Your information is used only to receive and respond to your
              inquiry. It is not used for advertising, profiling, newsletters,
              or unrelated marketing.
            </p>
          </section>
          <section className="policy-section" id="policy-2">
            <h2>Delivery and storage</h2>
            <p>
              The website does not save submissions in a dedicated database. The
              backend is hosted by Vercel, and Brevo delivers the message to my
              email inbox. The email may remain there until it is no longer
              needed.
            </p>
          </section>
          <section className="policy-section" id="policy-3">
            <h2>Sharing</h2>
            <p>
              Your personal information is not sold. It is processed only by the
              service providers needed to host the website and deliver your
              message.
            </p>
          </section>
          <section className="policy-section" id="policy-4">
            <h2>Cookies</h2>
            <p>
              This site does not currently use advertising or analytics cookies.
            </p>
          </section>
          <section className="policy-section" id="policy-5">
            <h2>Security and choices</h2>
            <p>
              The form uses HTTPS, validation, spam controls, and request
              limits. You may ask about, correct, or request deletion of
              information you submitted by emailing
              <a href="mailto:fadel.m200@gmail.com">fadel.m200@gmail.com</a>.
            </p>
          </section>
          <section className="policy-section" id="policy-6">
            <h2>External links and updates</h2>
            <p>
              GitHub, LinkedIn, and other external websites apply their own
              privacy policies. This page may be updated when the portfolio or
              its services change.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
