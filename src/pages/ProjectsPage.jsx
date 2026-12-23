import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import {
  FloatingActions,
  SiteFooter,
  SiteHeader,
  delayStyle,
  useScrollReveal,
} from "../components/SiteChrome";

const allProjectImages = Array.from({ length: 16 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return {
    src: `/vaishnavi-project-${num}.jpg`,
    alt: `Vaishnavi Construction project showcase ${idx + 1}`,
  };
});

export default function ProjectsPage() {
  const revealReady = useScrollReveal();

  useEffect(() => {
    document.title = "Our Projects | Vaishnavi Construction";
  }, []);

  return (
    <>
      <main id="top" className={revealReady ? "reveal-ready" : undefined}>
        <SiteHeader activeRoute="projects" headerTone="dark-hero" />

        <section className="page-cta-hero" aria-labelledby="projects-hero-title">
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
              <span aria-current="page">Our Projects</span>
            </nav>
            <p className="eyebrow eyebrow-light hero-animate" style={delayStyle(100)}>
              <span /> Portfolio showcase
            </p>
            <h1 id="projects-hero-title" className="hero-animate" style={delayStyle(180)}>
              Our <em>Projects</em>
            </h1>
            <p className="page-cta-hero-copy hero-animate" style={delayStyle(260)}>
              Explore our complete collection of industrial, commercial, and civil engineering builds delivered across India.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <a className="button button-primary" href="#all-projects">
                Explore gallery <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link className="button button-text-light" to="/contact">
                Discuss your project <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="projects-section section-space" id="all-projects" aria-label="All projects gallery">
          <div className="site-container">
            <div className="project-grid">
              {allProjectImages.map((project, index) => (
                <div
                  className="project-image-card"
                  key={project.src}
                  data-reveal="fade-up"
                  style={delayStyle((index % 3) * 80)}
                >
                  <img src={project.src} alt={project.alt} loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>

      <FloatingActions />
    </>
  );
}
