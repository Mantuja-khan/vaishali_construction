import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Award, Expand, ShieldCheck, X } from "lucide-react";

import {
  FloatingActions,
  SiteFooter,
  SiteHeader,
  delayStyle,
  useScrollReveal,
} from "../components/SiteChrome";

const certificates = [
  {
    id: "iso-9001-2015",
    standard: "ISO 9001:2015",
    title: "Certificate of Registration",
    subtitle: "Quality Management System",
    image: "/vaishnavi-certificate-iso-9001.jpg",
    alt: "Vaishnavi Construction ISO 9001:2015 Certificate of Registration",
    issuer: "Magnitude Management Services Pvt. Ltd. (MMS)",
    accreditation: "EGAC Accredited (CAB #011805) · IAF",
    scope:
      "Provision of Civil Construction Services including Warehousing, Commercial, Industrial, and Infrastructure Projects.",
    details: [
      { label: "Certificate No.", value: "26MEQXO03" },
      { label: "Initial Registration Date", value: "07/08/2026" },
      { label: "Issuance Date", value: "07/08/2026" },
      { label: "Date of Expiry", value: "06/08/2029" },
      { label: "1st Surveillance Due", value: "07/07/2027" },
      { label: "2nd Surveillance Due", value: "07/07/2028" },
    ],
  },
];

export default function CertificatesPage() {
  const revealReady = useScrollReveal();
  const [activeCertificate, setActiveCertificate] = useState(null);

  useEffect(() => {
    document.title = "Certificates | Vaishnavi Construction";
  }, []);

  useEffect(() => {
    if (!activeCertificate) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveCertificate(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeCertificate]);

  return (
    <>
      <main id="top" className={revealReady ? "reveal-ready" : undefined}>
        <SiteHeader activeRoute="certificates" headerTone="dark-hero" />

        <section className="page-cta-hero" aria-labelledby="certificates-hero-title">
          <img
            className="page-cta-hero-bg"
            src="/vaishnavi-construction-bg.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="page-cta-hero-shade" aria-hidden="true" />
          <div className="site-container page-cta-hero-content">
            <nav className="page-breadcrumb hero-animate" style={delayStyle(40)} aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Certificates</span>
            </nav>
            <p className="eyebrow eyebrow-light hero-animate" style={delayStyle(100)}>
              <span /> Accreditations &amp; quality
            </p>
            <h1 id="certificates-hero-title" className="hero-animate" style={delayStyle(180)}>
              Our <em>Certificates</em>
            </h1>
            <p className="page-cta-hero-copy hero-animate" style={delayStyle(260)}>
              Recognized certifications that reflect our commitment to quality management, safety, and disciplined engineering across every project.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <a className="button button-primary" href="#certificate-showcase">
                View certificates <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link className="button button-text-light" to="/contact">
                Discuss your project <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section
          className="certificates-section section-space"
          id="certificate-showcase"
          aria-labelledby="certificates-section-title"
        >
          <div className="site-container">
            <div className="gallery-group-header" data-reveal="fade-up">
              <div>
                <p className="eyebrow">
                  <span /> Certified excellence
                </p>
                <h2 id="certificates-section-title" className="gallery-group-title">
                  Registrations &amp; Quality Certifications
                </h2>
              </div>
              <span className="gallery-group-count">
                {certificates.length}{" "}
                {certificates.length === 1 ? "Certificate" : "Certificates"}
              </span>
            </div>

            <div className="certificates-list">
              {certificates.map((cert, index) => (
                <article
                  key={cert.id}
                  className="certificate-card"
                  data-reveal="fade-up"
                  style={delayStyle(index * 90)}
                >
                  <button
                    type="button"
                    className="certificate-media"
                    aria-label={`View full-size ${cert.standard} ${cert.title}`}
                    onClick={() => setActiveCertificate(cert)}
                  >
                    <img src={cert.image} alt={cert.alt} loading="lazy" decoding="async" />
                    <span className="gallery-card-overlay" aria-hidden="true">
                      <Expand size={20} />
                    </span>
                  </button>

                  <div className="certificate-body">
                    <div className="certificate-badges">
                      <span className="certificate-badge">
                        <Award size={14} aria-hidden="true" /> {cert.standard}
                      </span>
                      <span className="certificate-badge certificate-badge-blue">
                        <ShieldCheck size={14} aria-hidden="true" /> {cert.subtitle}
                      </span>
                    </div>

                    <h3>{cert.title}</h3>
                    <p className="certificate-scope">{cert.scope}</p>

                    <dl className="certificate-meta-grid">
                      {cert.details.map((row) => (
                        <div key={row.label} className="certificate-meta-item">
                          <dt>{row.label}</dt>
                          <dd>{row.value}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="certificate-issuer">
                      <strong>Issued by: {cert.issuer}</strong>
                      <span>{cert.accreditation}</span>
                    </div>

                    <button
                      type="button"
                      className="button button-primary certificate-open-btn"
                      onClick={() => setActiveCertificate(cert)}
                    >
                      View full certificate <Expand size={16} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>

      {activeCertificate && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeCertificate.standard} ${activeCertificate.title}`}
          onClick={() => setActiveCertificate(null)}
        >
          <div className="gallery-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="gallery-lightbox-top">
              <div className="gallery-lightbox-meta">
                <strong>
                  {activeCertificate.standard} — {activeCertificate.title}
                </strong>
                <span>Certificate No: {activeCertificate.details[0].value}</span>
              </div>
              <button
                type="button"
                className="gallery-lightbox-close"
                aria-label="Close certificate viewer"
                onClick={() => setActiveCertificate(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="gallery-lightbox-stage">
              <img src={activeCertificate.image} alt={activeCertificate.alt} />
            </div>
          </div>
        </div>
      )}

      <FloatingActions />
    </>
  );
}
