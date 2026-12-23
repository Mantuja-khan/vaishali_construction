import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
  FloatingActions,
  SiteFooter,
  SiteHeader,
  delayStyle,
  useScrollReveal,
} from "../components/site-chrome";

const constructionCategories = [
  {
    number: "01",
    title: "Industrial Project",
    image: "/vaishnavi-con-industrial.jpg",
    alt: "Modern industrial factory and warehouse exterior built with steel cladding",
    description:
      "Turnkey factories, manufacturing units, warehouses, and logistics hubs engineered for heavy-duty daily operations and rapid scalability.",
  },
  {
    number: "02",
    title: "High-Rise Buildings",
    image: "/vaishnavi-con-highrise.jpg",
    alt: "Twin contemporary high-rise glass and concrete tower buildings",
    description:
      "Multi-story commercial and residential towers built with advanced RCC framing, seismic safety standards, and modern facade systems.",
    contain: true,
  },
  {
    number: "03",
    title: "Finishing Works",
    image: "/vaishnavi-con-finishing.jpg",
    alt: "Skilled team executing interior finishing and carpentry work",
    description:
      "Flooring, plastering, interior carpentry, painting, cladding, and final architectural detailing delivered with crisp workmanship.",
  },
  {
    number: "04",
    title: "Precast",
    image: "/vaishnavi-con-precast.jpg",
    alt: "Crane hoisting a precast concrete building facade panel into place",
    description:
      "Factory-cured precast structural panels and elements lifted and assembled on site for faster timelines, uniform quality, and durability.",
  },
  {
    number: "05",
    title: "Pre-Engineered Buildings",
    image: "/vaishnavi-con-peb.jpg",
    alt: "Expansive pre-engineered steel building under assembly with overhead gantry crane",
    description:
      "Custom steel-frame PEB structures offering wide clear spans, cost efficiency, and accelerated erection for industrial campuses.",
  },
  {
    number: "06",
    title: "Maintenance and Solutions",
    image: "/vaishnavi-con-maintenance.jpg",
    alt: "Engineers inspecting structural scaffolding and building facade maintenance",
    description:
      "Preventive structural repairs, retrofitting, waterproofing, and ongoing facility maintenance solutions that extend building lifespan.",
  },
];

export const Route = createFileRoute("/construction")({
  head: () => ({
    meta: [
      { title: "Construction | Vaishnavi Construction" },
      {
        name: "description",
        content:
          "Construction capabilities at Vaishnavi Construction: Industrial Projects, High-Rise Buildings, Finishing Works, Precast, Pre-Engineered Buildings, and Maintenance Solutions.",
      },
      { property: "og:title", content: "Construction Services | Vaishnavi Construction" },
      {
        property: "og:description",
        content:
          "Explore our 6 core construction specialties delivered turnkey across Rajasthan, Haryana, and NCR.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConstructionPage,
});

function ConstructionPage() {
  const revealReady = useScrollReveal();

  return (
    <>
      <main id="top" className={revealReady ? "reveal-ready" : undefined}>
        <SiteHeader activeRoute="construction" headerTone="dark-hero" />

        <section className="page-cta-hero" aria-labelledby="con-hero-title">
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
              <span aria-current="page">Construction</span>
            </nav>
            <p className="eyebrow eyebrow-light hero-animate" style={delayStyle(100)}>
              <span /> Bringing it to life
            </p>
            <h1 id="con-hero-title" className="hero-animate" style={delayStyle(180)}>
              Construction <em>Services</em>
            </h1>
            <p className="page-cta-hero-copy hero-animate" style={delayStyle(260)}>
              Six specialized execution capabilities under one roof—built with safety, precision engineering, and timely handover.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <Link className="button button-primary" to="/projects">
                View our projects <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className="button button-text-light" to="/pre-construction">
                Pre-construction <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="con-section section-space" aria-label="Construction specialties">
          <div className="site-container">
            <div className="con-grid">
              {constructionCategories.map((item, index) => (
                <article
                  className="con-card"
                  key={item.title}
                  data-reveal="fade-up"
                  style={delayStyle((index % 3) * 90)}
                >
                  <img
                    className={`con-card-bg${item.contain ? " is-highrise" : ""}`}
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="con-card-shade" aria-hidden="true" />
                  <span className="con-card-number">{item.number}</span>
                  <div className="con-card-body">
                    <h2>{item.title}</h2>
                    <p>{item.description}</p>
                  </div>
                </article>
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
