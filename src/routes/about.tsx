import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
  AboutShowcaseSection,
  FloatingActions,
  SiteFooter,
  SiteHeader,
  VisionMissionSection,
  delayStyle,
  useScrollReveal,
} from "../components/site-chrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Vaishnavi Construction" },
      {
        name: "description",
        content:
          "Learn about Vaishnavi Construction, our turnkey capabilities since 2015, commitment to quality, vision, and mission in Bhiwadi, Rajasthan.",
      },
      { property: "og:title", content: "About Us | Vaishnavi Construction" },
      {
        property: "og:description",
        content:
          "Fast-growing turnkey construction company based in Bhiwadi, Rajasthan. Discover our commitment, vision, and mission.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const revealReady = useScrollReveal();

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
              From early planning to final handover, Vaishnavi Construction delivers turnkey civil, commercial, industrial, and residential projects across Rajasthan.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <a className="button button-primary" href="#contact">
                Discuss your project <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link className="button button-text-light" to="/career">
                Join our team <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <AboutShowcaseSection showReadMore={false} />

        <VisionMissionSection />

        <SiteFooter />
      </main>

      <FloatingActions />
    </>
  );
}
