import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Repeat2 } from "lucide-react";

import {
  AboutShowcaseSection,
  FloatingActions,
  SiteFooter,
  SiteHeader,
  VisionMissionSection,
  delayStyle,
  useScrollReveal,
} from "../components/SiteChrome";

const repeatedClients = [
  "TITAN BIOTECH LTD.",
  "PEPTECH BIOSCIENCES LTD",
  "UNIVERSAL SALES",
  "AUTOTECH SIRMAX INDIA PVT. LTD.",
  "SHREE SHYAM INDUSTRIAL CORPORATION",
  "THAKAR DASS & CO.",
  "UTTAM LIFESTYLE HOTELS PVT. LTD.",
  "BIHANI MANUFACTURING COMPANY PVT. LTD.",
  "SILVER TECH RISES",
  "REFLEX FOM",
];

export default function AboutPage() {
  const revealReady = useScrollReveal();

  useEffect(() => {
    document.title = "About Us | Vaishnavi Buildwell Pvt. Ltd.";
  }, []);

  return (
    <>
      <main id="top" className={revealReady ? "reveal-ready" : undefined}>
        <SiteHeader activeRoute="about" headerTone="dark-hero" />

        <section className="page-cta-hero" aria-labelledby="about-hero-title">
          <img
            className="page-cta-hero-bg"
            src="/vaishnavi-preconstruction-bg.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
          />
          <div className="page-cta-hero-shade" aria-hidden="true" />
          <div className="site-container page-cta-hero-content">
            <nav className="page-breadcrumb hero-animate" style={delayStyle(40)} aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">About Us</span>
            </nav>
            <p className="eyebrow eyebrow-light hero-animate" style={delayStyle(100)}>
              <span /> Who we are
            </p>
            <h1 id="about-hero-title" className="hero-animate" style={delayStyle(180)}>
              Building lasting value <em>with precision.</em>
            </h1>
            <p className="page-cta-hero-copy hero-animate" style={delayStyle(260)}>
              From early planning to final handover, Vaishnavi Buildwell Pvt. Ltd. delivers turnkey civil, commercial, industrial, and residential projects across Rajasthan.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <Link className="button button-primary" to="/contact">
                Discuss your project <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className="button button-text-light" to="/career">
                Join our team <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <AboutShowcaseSection showReadMore={false} />

        <VisionMissionSection />

        <section
          className="repeated-clients-section"
          id="repeated-clients"
          aria-labelledby="repeated-clients-title"
        >
          <div className="site-container">
            <div className="repeated-clients-head" data-reveal="fade-up">
              <div>
                <p className="eyebrow">
                  <span /> 91% repetitive customers
                </p>
                <h2 id="repeated-clients-title">
                  List of the Repeated <em>Client’s</em>
                </h2>
              </div>
              <span className="repeated-clients-badge">
                <Repeat2 size={15} aria-hidden="true" /> {repeatedClients.length} Key Clients
              </span>
            </div>

            <ol className="repeated-clients-grid" data-reveal="fade-up" style={delayStyle(80)}>
              {repeatedClients.map((client, index) => (
                <li key={client} className="repeated-client-item">
                  <span className="repeated-client-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="repeated-client-name">{client}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <SiteFooter />
      </main>

      <FloatingActions />
    </>
  );
}
