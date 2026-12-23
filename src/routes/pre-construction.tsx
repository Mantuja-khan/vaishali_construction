import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CalendarClock, Compass, PenTool } from "lucide-react";

import {
  FloatingActions,
  SiteFooter,
  SiteHeader,
  delayStyle,
  useScrollReveal,
} from "../components/site-chrome";

const preConstructionSteps = [
  {
    number: "01",
    icon: PenTool,
    title: "Design",
    image: "/vaishnavi-about.png",
    alt: "Architects and engineers reviewing construction blueprints on site",
    description:
      "We turn your project brief into build-ready architectural and structural drawings. Our in-house designers coordinate layout efficiency, load safety, material selection, and regulatory compliance so every detail is resolved before ground is broken.",
    points: [
      "Concept & architectural floor plans",
      "Structural engineering & RCC/steel detailing",
      "Value engineering for cost optimization",
    ],
  },
  {
    number: "02",
    icon: CalendarClock,
    title: "Planning and Scheduling",
    image: "/vaishnavi-preconstruction-bg.jpg",
    alt: "Large construction site showcasing structured planning and tower crane coordination",
    description:
      "Clear timelines and resource coordination keep complex builds predictable. We prepare detailed BOQs, procurement calendars, milestone schedules, and manpower deployment plans so every phase moves seamlessly toward handover.",
    points: [
      "Phased work schedules & milestone tracking",
      "Cost estimation, budgeting & BOQ preparation",
      "Procurement, equipment & manpower planning",
    ],
  },
  {
    number: "03",
    icon: Compass,
    title: "Land Survey",
    image: "/vaishnavi-land-survey.jpg",
    alt: "Surveyor operating a yellow total station instrument at a construction site",
    description:
      "Accurate site intelligence eliminates costly surprises during execution. Using digital theodolites, auto levels, and total station equipment, our survey team verifies boundaries, contours, levels, and setting-out lines with precision.",
    points: [
      "Topographical & boundary demarcation surveys",
      "Total station & digital theodolite layout",
      "Elevation, grading & drainage level checks",
    ],
  },
];

export const Route = createFileRoute("/pre-construction")({
  head: () => ({
    meta: [
      { title: "Pre-Construction | Vaishnavi Construction" },
      {
        name: "description",
        content:
          "Pre-construction services by Vaishnavi Construction: architectural and structural Design, Planning & Scheduling, and accurate Land Surveys.",
      },
      { property: "og:title", content: "Pre-Construction Services | Vaishnavi Construction" },
      {
        property: "og:description",
        content:
          "Start every build with clarity through Design, Planning & Scheduling, and precision Land Survey services.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PreConstructionPage,
});

function PreConstructionPage() {
  const revealReady = useScrollReveal();

  return (
    <>
      <main id="top" className={revealReady ? "reveal-ready" : undefined}>
        <SiteHeader activeRoute="pre-construction" headerTone="dark-hero" />

        <section className="page-cta-hero" aria-labelledby="precon-hero-title">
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
              <span aria-current="page">Pre-Construction</span>
            </nav>
            <p className="eyebrow eyebrow-light hero-animate" style={delayStyle(100)}>
              <span /> Before the build
            </p>
            <h1 id="precon-hero-title" className="hero-animate" style={delayStyle(180)}>
              Pre-<em>Construction</em>
            </h1>
            <p className="page-cta-hero-copy hero-animate" style={delayStyle(260)}>
              Bringing early design, realistic scheduling, and precision land surveys together so your project gets off to the right start.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <Link className="button button-primary" to="/contact">
                Start with a plan <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link className="button button-text-light" to="/construction">
                Construction services <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="precon-section section-space" aria-label="Pre-construction phases">
          <div className="site-container precon-list">
            {preConstructionSteps.map((step, index) => {
              const Icon = step.icon;
              const isReversed = index % 2 === 1;
              return (
                <article
                  className={`precon-row${isReversed ? " is-reversed" : ""}`}
                  key={step.title}
                  data-reveal={isReversed ? "fade-left" : "fade-right"}
                  style={delayStyle(index * 80)}
                >
                  <div className="precon-media">
                    <img src={step.image} alt={step.alt} loading="lazy" decoding="async" />
                    <span className="precon-step-badge">{step.number}</span>
                  </div>
                  <div className="precon-copy">
                    <div className="precon-title-row">
                      <span className="precon-icon" aria-hidden="true">
                        <Icon size={22} />
                      </span>
                      <h2>{step.title}</h2>
                    </div>
                    <p>{step.description}</p>
                    <ul className="precon-points">
                      {step.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <SiteFooter />
      </main>

      <FloatingActions />
    </>
  );
}
