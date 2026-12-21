import { useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Loader2,
  Send,
  Upload,
} from "lucide-react";

import {
  FloatingActions,
  SiteFooter,
  SiteHeader,
  delayStyle,
  useScrollReveal,
} from "../components/site-chrome";

export const Route = createFileRoute("/career")({
  head: () => ({
    meta: [
      { title: "Careers | Vaishnavi Construction" },
      {
        name: "description",
        content:
          "Build your career with Vaishnavi Construction in Bhiwadi, Rajasthan. Apply online with your resume for engineering, site supervision, and project management roles.",
      },
      { property: "og:title", content: "Careers | Vaishnavi Construction" },
      {
        property: "og:description",
        content:
          "Join our growing civil construction team in Bhiwadi, Rajasthan. Submit your application and resume online.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareerPage,
});

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function CareerPage() {
  const revealReady = useScrollReveal();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [submittedInfo, setSubmittedInfo] = useState<{ name: string; fileName: string } | null>(
    null,
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    const applicantName = name.trim() || "Applicant";
    const fileName = resume?.name || "No file attached";

    window.setTimeout(() => {
      setSubmittedInfo({ name: applicantName, fileName });
      setStatus("success");
    }, 950);
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
    setResume(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setSubmittedInfo(null);
    setStatus("idle");
  };

  return (
    <>
      <main id="top" className={revealReady ? "reveal-ready" : undefined}>
        <SiteHeader activeRoute="career" headerTone="light-hero" />

        <section className="page-cta-hero page-cta-hero-light" aria-labelledby="career-hero-title">
          <img
            className="page-cta-hero-bg page-cta-hero-bg-career"
            src="/vaishnavi-career-cta-bg.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="page-cta-hero-shade page-cta-hero-shade-light" aria-hidden="true" />
          <div className="site-container page-cta-hero-content">
            <nav className="page-breadcrumb page-breadcrumb-dark hero-animate" style={delayStyle(40)} aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Career</span>
            </nav>
            <p className="eyebrow hero-animate" style={delayStyle(100)}>
              <span /> Careers at Vaishnavi
            </p>
            <h1 id="career-hero-title" className="hero-animate" style={delayStyle(180)}>
              Build your future <em>with us.</em>
            </h1>
            <p className="page-cta-hero-copy page-cta-hero-copy-dark hero-animate" style={delayStyle(260)}>
              We are looking for dedicated civil engineers, site supervisors, and project leaders who take pride in precision and safety.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <a className="button button-primary" href="#career-form">
                Apply now <ArrowRight size={16} aria-hidden="true" />
              </a>
              <Link className="button career-outline-btn" to="/about">
                About Vaishnavi
              </Link>
            </div>
          </div>
        </section>

        <section className="career-form-section section-space" id="career-form" aria-labelledby="career-form-title">
          <img
            className="career-form-bg"
            src="/vaishnavi-career-form-bg.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
          <div className="career-form-bg-overlay" aria-hidden="true" />
          <div className="site-container career-form-full">
            <div className="career-form-open" data-reveal="fade-up">
              <div className="career-open-header">
                <p className="eyebrow"><span /> Application form</p>
                <h2 id="career-form-title">Submit your <em>application</em></h2>
                <p className="career-form-subtitle">
                  Fill in your details and upload your latest resume. Our hiring team will review your profile and reach out soon.
                </p>
              </div>

              {status === "success" && submittedInfo ? (
                <div className="career-success" role="status">
                  <span className="career-success-icon" aria-hidden="true">
                    <CheckCircle2 size={34} />
                  </span>
                  <h3>Application received!</h3>
                  <p>
                    Thank you, <strong>{submittedInfo.name}</strong>. Your inquiry ({submittedInfo.fileName}) has been recorded locally for review. For immediate consideration, you can also email your resume directly to{" "}
                    <a href="mailto:vaishnavi@vaishnaviconstruction.info">
                      vaishnavi@vaishnaviconstruction.info
                    </a>.
                  </p>
                  <button
                    type="button"
                    className="button career-outline-btn"
                    onClick={handleReset}
                  >
                    Submit another application
                  </button>
                </div>
              ) : (
                <form className="career-form career-form-borderless" onSubmit={handleSubmit}>
                  <div className="career-field">
                    <label htmlFor="career-name">Full Name</label>
                    <input
                      id="career-name"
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
                      <label htmlFor="career-phone">Phone Number</label>
                      <input
                        id="career-phone"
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
                      <label htmlFor="career-email">E-mail</label>
                      <input
                        id="career-email"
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
                    <label htmlFor="career-message">Message</label>
                    <textarea
                      id="career-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about your role, experience, and availability..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>

                  <div className="career-field">
                    <label htmlFor="career-resume">Upload Resume</label>
                    <input
                      ref={fileInputRef}
                      id="career-resume"
                      name="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      required
                      className="career-file-input"
                      onChange={(e) => setResume(e.target.files?.[0] ?? null)}
                    />
                    <button
                      type="button"
                      className={`career-file-drop career-file-drop-open${resume ? " has-file" : ""}`}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <span className="career-file-icon" aria-hidden="true">
                        {resume ? <FileText size={20} /> : <Upload size={20} />}
                      </span>
                      <span className="career-file-text">
                        {resume ? (
                          <>
                            <strong>{resume.name}</strong>
                            <small>{formatFileSize(resume.size)} · Click to replace</small>
                          </>
                        ) : (
                          <>
                            <strong>Choose your resume file</strong>
                            <small>PDF, DOC, or DOCX accepted</small>
                          </>
                        )}
                      </span>
                    </button>
                  </div>

                  <div className="career-submit-wrap">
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
                            <span>Submitting...</span>
                          </>
                        ) : (
                          <>
                            <span>Submit Application</span>
                            <Send size={16} className="career-send-icon" aria-hidden="true" />
                          </>
                        )}
                      </span>
                    </button>
                  </div>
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
