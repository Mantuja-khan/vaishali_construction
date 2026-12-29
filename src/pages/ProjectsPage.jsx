import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import {
  FloatingActions,
  SiteFooter,
  SiteHeader,
  delayStyle,
  useScrollReveal,
} from "../components/SiteChrome";

const projectImageModules = import.meta.glob("../assets/images/*.{png,jpg,jpeg,PNG,JPG,JPEG}", {
  eager: true,
  import: "default",
});

function getProjectImage(fileName) {
  const matchKey = Object.keys(projectImageModules).find((key) =>
    key.replace(/\\/g, "/").endsWith(`/${fileName}`),
  );
  return matchKey ? projectImageModules[matchKey] : null;
}

// Matched strictly against the uploaded Excel "Project Register" sheet:
// Status === "Ongoing"
const ongoingFileNames = [
  "Screenshot 2026-12-29 104506.png", // M/S APOLLO PIPES LTD. (Ongoing)
  "Screenshot 2026-12-29 104625.png", // M/S TITAN AGRITECH LIMITED (Moved to Ongoing)
  "Screenshot 2026-12-29 104717.png", // M/S PEPTECH BIOSCIENCES LTD. (UNIT-I) (Moved to Ongoing)
  "Screenshot 2026-12-29 104731.png", // M/S PEPTECH BIOSCIENCES LTD. (UNIT-II) (Ongoing)
  "Screenshot 2026-12-29 104748.png", // M/S PEPTECH BIOSCIENCES LTD. (UNIT-III) (Ongoing)
  "ongoing-meteor-warehousing.jpg",   // METEOR WAREHOUSING PVT. LTD. (Ongoing)
  "ongoing-vectus-polymers.jpg",      // VECTUS POLYMERS PVT. LTD. (Ongoing)
];

// Status === "Completed" or "Not specified" (plus Chemie Products moved from Ongoing)
const completedFileNames = [
  "Screenshot 2026-12-29 104526.png", // M/S APL APOLLO TUBE LTD. (Completed)
  "Screenshot 2026-12-29 104539.png", // M/S CHEMIE PRODUCTS PVT. LTD. (Moved to Completed)
  "Screenshot 2026-12-29 104554.png", // M/S KRISHNA BANSAL (Completed)
  "Screenshot 2026-12-29 104611.png", // M/S DCM TEXTILES (Not specified)
  "Screenshot 2026-12-29 104638.png", // M/S TITAN BIO-TECH LTD. (UNIT-II) (Not specified)
  "Screenshot 2026-12-29 104651.png", // M/S TITAN BIO-TECH LTD. (UNIT-III) (Not specified)
  "Screenshot 2026-12-29 104705.png", // M/S TITAN BIO-TECH LTD. (UNIT-IV) (Not specified)
  "Screenshot 2026-12-29 104805.png", // M/S FREIGHT SYSTEMS (INDIA PVT. LTD.) (Not specified)
  "Screenshot 2026-12-29 104820.png", // M/S AUTOTECH-SIRMAX INDIA PVT. LTD. (Not specified)
  "Screenshot 2026-12-29 104836.png", // M/S SHREE SHYAM INDUSTRIAL CORPORATION (Not specified)
  "Screenshot 2026-12-29 104852.png", // M/S STROK ENGINEERING PRIVATE LIMITED (Not specified)
  "Screenshot 2026-12-29 104908.png", // M/S BLV HEALTHCARE (Not specified)
  "Screenshot 2026-12-29 104922.png", // M/S THAKAR DASS & CO. PVT. LTD. (Not specified)
  "Screenshot 2026-12-29 104935.png", // M/S SATYANDER SINGH (Not specified)
  "Screenshot 2026-12-29 104954.png", // M/S UNIVERSAL SALES (UNIT-I) (Not specified)
  "Screenshot 2026-12-29 105010.png", // UNIVERSAL SALES (UNIT-II) (Not specified)
  "Screenshot 2026-12-29 105026.png", // M/S MARS ASSOCIATES (Not specified)
  "Screenshot 2026-12-29 105038.png", // M/S LAXMI INDUSTRIAL CORPORATION (Not specified)
  "Screenshot 2026-12-29 105050.png", // UTTAM LIFESTYLE HOTELS PVT. LTD. (Not specified)
  "Screenshot 2026-12-29 105104.png", // M/S PARAMOUNT INSTRUMENTS (Not specified)
  "Screenshot 2026-12-29 105115.png", // M/S BIHANI MANUFACTURING PVT. LTD. (Not specified)
  "Screenshot 2026-12-29 105128.png", // M/S MOON WARE (MATHURA) (Not specified)
];

const ongoingProjectImages = ongoingFileNames
  .map((name, idx) => {
    const src = getProjectImage(name);
    return src ? { src, alt: `Ongoing project ${idx + 1}` } : null;
  })
  .filter(Boolean);

const completedProjectImages = completedFileNames
  .map((name, idx) => {
    const src = getProjectImage(name);
    return src ? { src, alt: `Completed project ${idx + 1}` } : null;
  })
  .filter(Boolean);

export default function ProjectsPage() {
  const revealReady = useScrollReveal();
  const [searchParams] = useSearchParams();
  const [activeIndex, setActiveIndex] = useState(null);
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
      : [...ongoingProjectImages, ...completedProjectImages];

  useEffect(() => {
    document.title = `${pageLabel} | Vaishnavi Construction`;
  }, [pageLabel]);

  useEffect(() => {
    setActiveIndex(null);
  }, [type]);

  useEffect(() => {
    if (activeIndex === null || projectImages.length === 0) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % projectImages.length,
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + projectImages.length) % projectImages.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, projectImages.length]);

  const activeImage =
    activeIndex !== null ? projectImages[activeIndex] || null : null;

  const stepLightbox = (delta) => {
    if (projectImages.length === 0) return;
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev + delta + projectImages.length) % projectImages.length,
    );
  };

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
                  <button
                    type="button"
                    className="project-image-card project-image-btn"
                    key={project.src}
                    data-reveal="fade-up"
                    style={delayStyle((index % 3) * 80)}
                    aria-label={`Open ${project.alt}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    <img src={project.src} alt={project.alt} loading="lazy" decoding="async" />
                    <span className="gallery-card-overlay" aria-hidden="true">
                      <Expand size={20} />
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        <SiteFooter />
      </main>

      {activeImage && activeIndex !== null && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          onClick={() => setActiveIndex(null)}
        >
          <div className="gallery-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="gallery-lightbox-top">
              <div className="gallery-lightbox-meta">
                <strong>{pageLabel}</strong>
                <span>
                  {activeIndex + 1} / {projectImages.length}
                </span>
              </div>
              <button
                type="button"
                className="gallery-lightbox-close"
                aria-label="Close image viewer"
                onClick={() => setActiveIndex(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="gallery-lightbox-stage">
              <button
                type="button"
                className="gallery-lightbox-nav gallery-lightbox-prev"
                aria-label="Previous photo"
                onClick={() => stepLightbox(-1)}
              >
                <ChevronLeft size={24} />
              </button>
              <img src={activeImage.src} alt={activeImage.alt} />
              <button
                type="button"
                className="gallery-lightbox-nav gallery-lightbox-next"
                aria-label="Next photo"
                onClick={() => stepLightbox(1)}
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      )}

      <FloatingActions />
    </>
  );
}
