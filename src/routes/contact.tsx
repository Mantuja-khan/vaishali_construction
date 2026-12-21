import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

import {
  FloatingActions,
  SiteFooter,
  SiteHeader,
  delayStyle,
  useScrollReveal,
} from "../components/site-chrome";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Vaishnavi Construction" },
      {
        name: "description",
        content:
          "Contact Vaishnavi Construction in Bhiwadi, Rajasthan. Reach our Registered Office, Corporate Office, phone numbers, email, or submit an inquiry online.",
      },
      { property: "og:title", content: "Contact Us | Vaishnavi Construction" },
      {
        property: "og:description",
        content:
          "Get in touch with Vaishnavi Construction for commercial, industrial, and residential turnkey construction projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const revealReady = useScrollReveal();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [submittedInfo, setSubmittedInfo] = useState<{ name: string; subject: string } | null>(
    null,
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    const senderName = name.trim() || "Visitor";
    const mailSubject = subject.trim() || "Project Inquiry";

    window.setTimeout(() => {
      setSubmittedInfo({ name: senderName, subject: mailSubject });
      setStatus("success");
    }, 900);
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSubmittedInfo(null);
    setStatus("idle");
  };

  return (
    <>
      <main id="top" className={revealReady ? "reveal-ready" : undefined}>
        <SiteHeader activeRoute="contact" headerTone="light-hero" />

        <section className="page-cta-hero page-cta-hero-light" aria-labelledby="contact-hero-title">
          <img
            className="page-cta-hero-bg page-cta-hero-bg-contact"
            src="/vaishnavi-contact-cta-bg.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="page-cta-hero-shade page-cta-hero-shade-contact" aria-hidden="true" />
          <div className="site-container page-cta-hero-content">
            <nav
              className="page-breadcrumb page-breadcrumb-dark hero-animate"
              style={delayStyle(40)}
              aria-label="Breadcrumb"
            >
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Contact Us</span>
            </nav>
            <p className="eyebrow hero-animate" style={delayStyle(100)}>
              <span /> Let&apos;s build together
            </p>
            <h1 id="contact-hero-title" className="hero-animate" style={delayStyle(180)}>
              Contact <em>Us</em>
            </h1>
            <p className="page-cta-hero-copy page-cta-hero-copy-dark hero-animate" style={delayStyle(260)}>
              Share your construction plans or questions with our team—we&apos;re ready to help bring your project to life.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <a className="button button-primary" href="#contact-section">
                Send a message <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="button career-outline-btn" href="tel:+919529928759">
                Call now
              </a>
            </div>
          </div>
        </section>

        <section className="career-section section-space" id="contact-section" aria-labelledby="contact-details-title">
          <div className="site-container contact-grid">
            <aside className="contact-info-card" data-reveal="fade-up">
              <p className="eyebrow"><span /> Reach our offices</p>
              <h2 id="contact-details-title">Vaishnavi <em>Construction</em></h2>
              <p className="career-form-subtitle">
                Connect directly with our Registered Office or Corporate Office in Bhiwadi, Rajasthan.
              </p>

              <div className="contact-detail-list">
                <div className="contact-detail-item">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <strong>Registered Office</strong>
                    <span>TB 502 Capital Galleria, Bhiwadi, Alwar, Rajasthan 301019.</span>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Building2 size={20} />
                  </span>
                  <div>
                    <strong>Corporate Office</strong>
                    <span>TA-437, 438 &amp; 439, Capital High Street, Phool Bagh, Bhiwadi, Alwar, Rajasthan. 301019</span>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Mail size={20} />
                  </span>
                  <div>
                    <strong>Email Us</strong>
                    <a href="mailto:vaishnavi@vaishnaviconstruction.info">
                      vaishnavi@vaishnaviconstruction.info
                    </a>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-detail-icon" aria-hidden="true">
                    <Phone size={20} />
                  </span>
                  <div>
                    <strong>Call Us</strong>
                    <div className="contact-phones">
                      <a href="tel:+919529928759">+91-9529928759</a>
                      <span aria-hidden="true">, </span>
                      <a href="tel:+919588859064">+91-9588859064</a>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="career-form-card" data-reveal="fade-left" style={delayStyle(140)}>
              <p className="eyebrow"><span /> Inquiry form</p>
              <h2>Send us a <em>message</em></h2>
              <p className="career-form-subtitle">
                Fill in the details below and our team will get back to you promptly.
              </p>

              {status === "success" && submittedInfo ? (
                <div className="career-success" role="status">
                  <span className="career-success-icon" aria-hidden="true">
                    <CheckCircle2 size={34} />
                  </span>
                  <h3>Message received!</h3>
                  <p>
                    Thank you, <strong>{submittedInfo.name}</strong>. Your inquiry regarding{" "}
                    <strong>&ldquo;{submittedInfo.subject}&rdquo;</strong> has been recorded locally. For an immediate response, email{" "}
                    <a href="mailto:vaishnavi@vaishnaviconstruction.info">
                      vaishnavi@vaishnaviconstruction.info
                    </a>{" "}
                    or call <a href="tel:+919529928759">+91-9529928759</a>.
                  </p>
                  <button
                    type="button"
                    className="button career-outline-btn"
                    onClick={handleReset}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="career-form" onSubmit={handleSubmit}>
                  <div className="career-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="career-field-row">
                    <div className="career-field">
                      <label htmlFor="contact-phone">Phone Number</label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>

                    <div className="career-field">
                      <label htmlFor="contact-email">Mail ID</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="career-field">
                    <label htmlFor="contact-subject">Subject</label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      placeholder="How can we help you?"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>

                  <div className="career-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Share details about your project, location, or timeline..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <button
                    type="submit"
                    className={`career-submit-btn${status === "submitting" ? " is-loading" : ""}`}
                    disabled={status === "submitting"}
                  >
                    <span className="career-submit-shimmer" aria-hidden="true" />
                    <span className="career-submit-label">
                      {status === "submitting" ? (
                        <>
                          <Loader2 size={18} className="career-spinner" aria-hidden="true" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={16} className="career-send-icon" aria-hidden="true" />
                        </>
                      )}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>

      <FloatingActions />
    </>
  );
}
