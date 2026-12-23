import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
  FloatingActions,
  LeadershipSection,
  SiteFooter,
  SiteHeader,
  delayStyle,
  useScrollReveal,
} from "../components/SiteChrome";

export default function DirectorMessagePage() {
  const revealReady = useScrollReveal();

  useEffect(() => {
    document.title = "Director Message | Vaishnavi Construction";
  }, []);

  return (
    <>
      <main id="top" className={revealReady ? "reveal-ready" : undefined}>
        <SiteHeader activeRoute="director-message" headerTone="dark-hero" />

        <section className="page-cta-hero" aria-labelledby="director-hero-title">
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
              <span aria-current="page">Director Message</span>
            </nav>
            <p className="eyebrow eyebrow-light hero-animate" style={delayStyle(100)}>
              <span /> Leadership
            </p>
            <h1 id="director-hero-title" className="hero-animate" style={delayStyle(180)}>
              Director&apos;s <em>Message</em>
            </h1>
            <p className="page-cta-hero-copy hero-animate" style={delayStyle(260)}>
              Guiding Vaishnavi Construction with vision, engineering discipline, and a relentless focus on getting every build right the first time.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <Link className="button button-primary" to="/contact">
                Connect with us <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className="button button-text-light" to="/machinery">
                Our machinery <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <LeadershipSection heading="Director's Message" />

        <SiteFooter />
      </main>

      <FloatingActions />
    </>
  );
}
