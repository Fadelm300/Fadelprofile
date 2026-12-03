import "./ContactMe.css";
import { useState, useEffect, useRef } from "react";
import { sendContactMessage } from "../../controllers/contactController";
const MESSAGE_LINK_PATTERN =
  /\b(?:https?:\/\/|www\.|(?:[a-z0-9-]+\.)+(?:com|net|org|io|app|dev|xyz|info|biz|me|co)(?:\/|\b))/iu;

const ContactMe = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      sectionRef.current
        ?.querySelectorAll(".cm-reveal")
        .forEach((el) => el.classList.add("cm-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("cm-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    sectionRef.current
      ?.querySelectorAll(".cm-reveal")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((current) => ({ ...current, [name]: value }));

    if (status !== "loading") {
      setStatus(null);
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // A filled honeypot yields a quiet success on the server without sending mail.
    const websiteField = e.currentTarget.elements.namedItem("website");
    if (formData.website.trim() || websiteField?.value.trim()) {
      setFormData((current) => ({ ...current, website: "" }));
      if (websiteField) websiteField.value = "";
      setStatus("error");
      setErrorMessage("Please try sending your message again.");
      return;
    }

    if (MESSAGE_LINK_PATTERN.test(`${formData.name} ${formData.message}`)) {
      setStatus("error");
      setErrorMessage("Links are not allowed in the name or message.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await sendContactMessage(formData);
      if (response.success) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
          website: "",
        });
      } else {
        setStatus("error");
        setErrorMessage(response.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Unexpected error occurred.");
    }
  };

  const [copyStatus, setCopyStatus] = useState("");
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("fadel.m200@gmail.com");
      setCopyStatus("Email address copied");
    } catch {
      setCopyStatus("fadel.m200@gmail.com");
    }
  };
  return (
    <>
      <section
        className="section contact-section"
        id="contactme"
        ref={sectionRef}
      >
        <div className="wrap contact-layout">
          <div className="heading-copy cm-left">
            <h2 className="cm-reveal" style={{ "--d": "80ms" }}>
              Let's build
              <br />
              something
              <br />
              <em>great</em>
            </h2>
            <p className="cm-reveal" style={{ "--d": "170ms" }}>
              Have a project in mind or just want to say hi?
              <br />
              My inbox is always open.
            </p>
            <a
              className="email cm-reveal"
              href="mailto:fadel.m200@gmail.com"
              style={{ "--d": "260ms" }}
            >
              <svg className="icon" aria-hidden="true">
                <use href="#mail" />
              </svg>
              fadel.m200@gmail.com
            </a>
            <div className="social-links cm-reveal" style={{ "--d": "350ms" }}>
              <a
                href="https://www.linkedin.com/in/fadel-mohammad-b70662151"
                target="_blank"
                rel="noopener noreferrer"
                className="cm-reveal"
                style={{ "--d": "440ms" }}
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/Fadelm300"
                target="_blank"
                rel="noopener noreferrer"
                className="cm-reveal"
                style={{ "--d": "530ms" }}
              >
                GitHub
              </a>
              <button data-copy type="button" onClick={copyEmail}>
                Copy email
              </button>
            </div>
          </div>
          <form className="contact-form cm-right" onSubmit={handleSubmit}>
            <div className="cm-honeypot" aria-hidden="true">
              <label htmlFor="cm-website">Website</label>
              <input
                id="cm-website"
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="cm-reveal field" style={{ "--d": "100ms" }}>
              <label htmlFor="cm-name">Full Name</label>
              <input
                id="cm-name"
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                minLength={2}
                maxLength={80}
                required
              />
            </div>

            <div className="cm-reveal field" style={{ "--d": "190ms" }}>
              <label htmlFor="cm-email">Email Address</label>
              <input
                id="cm-email"
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                maxLength={254}
                required
              />
            </div>

            <div className="cm-reveal field" style={{ "--d": "280ms" }}>
              <label htmlFor="cm-phone">
                Phone <span className="cm-optional">(optional)</span>
              </label>
              <input
                id="cm-phone"
                type="tel"
                name="phone"
                placeholder="+973 00 000 000"
                value={formData.phone}
                onChange={handleChange}
                minLength={5}
                maxLength={25}
                pattern={String.raw`[+0-9 .\(\)\-]*`}
                title="Use numbers, spaces, parentheses, dots, plus signs, or hyphens only."
              />
            </div>

            <div className="cm-reveal field" style={{ "--d": "370ms" }}>
              <label htmlFor="cm-message">Message</label>
              <textarea
                id="cm-message"
                name="message"
                placeholder="How can I help you?"
                value={formData.message}
                onChange={handleChange}
                minLength={10}
                maxLength={2000}
                required
              />
            </div>

            <div className="cm-reveal cm-submit-row" style={{ "--d": "460ms" }}>
              <button
                type="submit"
                className={[
                  "button primary",
                  status === "loading" ? "cm-btn--loading" : "",
                  status === "success" ? "cm-btn--success" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                disabled={status === "loading"}
              >
                <span className="cm-btn-label">
                  {status === "loading"
                    ? "Sending…"
                    : status === "success"
                      ? "Message submitted ✓"
                      : "Send message"}
                </span>
              </button>

              {status === "error" && (
                <p className="cm-error" role="alert">
                  {errorMessage}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
      <div className="toast" role="status" aria-live="polite">
        {copyStatus}
      </div>
    </>
  );
};
export default ContactMe;
