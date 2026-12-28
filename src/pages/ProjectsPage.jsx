import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import {
  FloatingActions,
  SiteFooter,
  SiteHeader,
  delayStyle,
  useScrollReveal,
} from "../components/SiteChrome";

const ongoingProjectImages = [];
const completedProjectImages = [];

export default function ProjectsPage() {
  const revealReady = useScrollReveal();
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type");

  const isOngoing = type === "ongoing";
  const isCompleted = type === "completed";

  const pageLabel = isOngoing
    ? "Ongoing Projects"
    : isCompleted
      ? "Completed Projects"
      : "Our Projects";
  const headingLead = isOngoing ? "Ongoing" : isCompleted ? "Completed" : "Our";
  const projectImages = isOngoing
    ? ongoingProjectImages
    : isCompleted
      ? completedProjectImages
      : [];

  useEffect(() => {
    document.title = `${pageLabel} | Vaishnavi Construction`;
  }, [pageLabel]);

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
              <span aria-current="page">{pageLabel}</span>
            </nav>
            <p className="eyebrow eyebrow-light hero-animate" style={delayStyle(100)}>
              <span /> Portfolio showcase
            </p>
            <h1 id="projects-hero-title" className="hero-animate" style={delayStyle(180)}>
              {headingLead} <em>Projects</em>
            </h1>
            <p className="page-cta-hero-copy hero-animate" style={delayStyle(260)}>
              Explore our complete collection of industrial, commercial, and civil engineering builds delivered across India.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <Link className="button button-primary" to="/gallery">
                View gallery <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className="button button-text-light" to="/contact">
                Discuss your project <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="projects-section section-space" id="all-projects" aria-label={pageLabel}>
          <div className="site-container">
            {projectImages.length > 0 && (
              <div className="project-grid">
                {projectImages.map((project, index) => (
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
            )}
          </div>
        </section>

        <SiteFooter />
      </main>

      <FloatingActions />
    </>
  );
}
