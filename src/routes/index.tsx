import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  HardHat,
  Layers3,
  Ruler,
  ShieldCheck,
  Star,
  UserRound,
} from "lucide-react";

import heroVideo from "../assets/IMG_4038.MOV";
import {
  AboutShowcaseSection,
  FloatingActions,
  SiteFooter,
  SiteHeader,
  VisionMissionSection,
  delayStyle,
  useScrollReveal,
} from "../components/site-chrome";

const projectImages = Array.from({ length: 3 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  return {
    src: `/vaishnavi-project-${num}.jpg`,
    alt: `Vaishnavi Construction project showcase ${idx + 1}`,
  };
});

const teamPhotos = [
  {
    src: "/vaishnavi-team-1.jpg",
    alt: "Vaishnavi Construction team meeting in the conference room",
  },
  {
    src: "/vaishnavi-team-2.jpg",
    alt: "Vaishnavi Construction office staff group photo",
  },
  {
    src: "/vaishnavi-team-3.jpg",
    alt: "Vaishnavi Construction leadership and engineers in the boardroom",
  },
  {
    src: "/vaishnavi-team-4.jpg",
    alt: "Vaishnavi Construction on-site engineers and workers",
  },
];

const marqueeItems: number[] = [];

const PRELOADER_LINE_1 = "VAISHNAVI".split("");
const PRELOADER_LINE_2 = "CONSTRUCTION".split("");

const scatterCoords: Array<[number, number, number]> = [
  [-38, -28, -24],
  [30, -34, 18],
  [-44, 12, -19],
  [42, -14, 28],
  [-22, -40, -16],
  [26, 34, 22],
  [-32, 32, -26],
  [46, 18, 15],
  [0, -42, -12],
  [-46, -10, 20],
  [34, 30, -22],
  [-18, 40, 17],
  [18, -36, -20],
  [44, -26, 25],
  [-36, 26, -15],
  [28, 38, 19],
  [-28, -34, -28],
  [38, 14, 21],
  [-42, 4, -18],
  [12, 42, 14],
  [-14, -38, -23],
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vaishnavi Construction | Turnkey Construction in Bhiwadi" },
      {
        name: "description",
        content:
          "Vaishnavi Construction delivers one-stop turnkey construction solutions for projects of every kind in Bhiwadi, Rajasthan.",
      },
      {
        property: "og:title",
        content: "Vaishnavi Construction | Building with confidence",
      },
      {
        property: "og:description",
        content:
          "Turnkey construction solutions, from the first plan to the finished build. Based in Bhiwadi, Rajasthan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function TeamPhotoCard({
  src,
  alt,
  delayMs,
}: {
  src: string;
  alt: string;
  delayMs: number;
}) {
  return (
    <div className="team-card" data-reveal="fade-up" style={delayStyle(delayMs)}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

function FounderPortrait() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="founder-portrait-stage" data-reveal="fade-right">
      <div className="founder-arch" aria-hidden="true" />
      <div className="founder-frame-bracket" aria-hidden="true" />
      <div className="founder-photo-wrap">
        {failed ? (
          <div className="founder-photo-fallback" role="img" aria-label="Founder & Managing Director portrait placeholder">
            <UserRound size={96} strokeWidth={1.25} aria-hidden="true" />
            <span>Add /vaishnavi-founder.jpg</span>
          </div>
        ) : (
          <img
            src="/vaishnavi-founder.jpg"
            alt="Founder and Managing Director of Vaishnavi Construction"
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}

function BrandPreloader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"scatter" | "assemble" | "dock" | "done">("scatter");
  const markRef = useRef<HTMLImageElement | null>(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setPhase("assemble");
      });
    });

    const dockTimer = window.setTimeout(() => {
      const markEl = markRef.current;
      const targetEl = document.querySelector<HTMLElement>(".site-header .brand-logo");
      if (markEl) {
        if (targetEl) {
          const m = markEl.getBoundingClientRect();
          const t = targetEl.getBoundingClientRect();
          const targetVCWidth = Math.max(t.height * (323 / 189), 30);
          const dx = t.left + targetVCWidth / 2 - (m.left + m.width / 2);
          const dy = t.top + t.height / 2 - (m.top + m.height / 2);
          const scale = Math.max(0.2, t.height / Math.max(m.height, 1));
          markEl.style.setProperty("--dock-x", `${dx}px`);
          markEl.style.setProperty("--dock-y", `${dy}px`);
          markEl.style.setProperty("--dock-scale", `${scale}`);
        } else {
          markEl.style.setProperty("--dock-x", `-38vw`);
          markEl.style.setProperty("--dock-y", `-42vh`);
          markEl.style.setProperty("--dock-scale", `0.32`);
        }
      }
      setPhase("dock");
    }, 1850);

    const finishTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      setPhase("done");
      onDoneRef.current();
    }, 2700);

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      window.clearTimeout(dockTimer);
      window.clearTimeout(finishTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const getScatterStyle = (index: number): CSSProperties => {
    const [dx, dy, rot] = scatterCoords[index % scatterCoords.length] ?? [0, -30, 0];
    return {
      "--sx": `${dx}vw`,
      "--sy": `${dy}vh`,
      "--sr": `${rot}deg`,
      "--ld": `${(index % 7) * 55}ms`,
    } as CSSProperties;
  };

  if (phase === "done") return null;

  return (
    <div
      className={`brand-preloader is-${phase}`}
      role="status"
      aria-label="Loading Vaishnavi Construction"
    >
      <div className="preloader-backdrop" aria-hidden="true" />
      <div className="preloader-stage">
        <img
          ref={markRef}
          className="preloader-mark"
          src="/vaishnavi-vc-mark.png"
          alt="Vaishnavi Construction"
        />
        <div className="preloader-wordmark" aria-hidden="true">
          <div className="preloader-word">
            {PRELOADER_LINE_1.map((ch, idx) => (
              <span
                key={`v-${idx}`}
                className="preloader-char"
                style={getScatterStyle(idx)}
              >
                {ch}
              </span>
            ))}
          </div>
          <div className="preloader-word preloader-word-sub">
            {PRELOADER_LINE_2.map((ch, idx) => (
              <span
                key={`c-${idx}`}
                className="preloader-char"
                style={getScatterStyle(PRELOADER_LINE_1.length + idx)}
              >
                {ch}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Index() {
  const revealReady = useScrollReveal();
  const [showPreloader, setShowPreloader] = useState(true);

  return (
    <>
      {showPreloader && <BrandPreloader onDone={() => setShowPreloader(false)} />}
      <main
        id="top"
        className={`${revealReady ? "reveal-ready" : ""}${showPreloader ? " is-preloading" : ""}`.trim() || undefined}
      >
        <SiteHeader activeRoute="home" headerTone="dark-hero" />

        <section className="hero" id="home" aria-labelledby="hero-title">
          <video
            className="hero-video"
            src={heroVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="site-container hero-content">
            <p className="eyebrow eyebrow-light hero-animate" style={delayStyle(60)}>
              <span /> One team. Every step.
            </p>
            <h1 id="hero-title" className="hero-animate" style={delayStyle(140)}>
              Building your vision.<br /><em>With confidence.</em>
            </h1>
            <p className="hero-description hero-animate" style={delayStyle(240)}>
              One-stop turnkey construction solutions for projects of every kind—planned with care and built to get it right the first time.
            </p>
            <div className="hero-actions hero-animate" style={delayStyle(320)}>
              <a className="button button-primary" href="#contact">
                Discuss your project <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="button button-text-light" href="#about">
                Discover Vaishnavi <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-facts hero-animate" style={delayStyle(420)} aria-label="Company highlights">
              <div><strong>2015</strong><span>Established</span></div>
              <div><strong>₹50 Cr</strong><span>Annual turnover</span></div>
              <div><strong>91%</strong><span>Repetitive customer</span></div>
              <div><strong>Bhiwadi</strong><span>Rajasthan, India</span></div>
            </div>
          </div>
          <a className="hero-scroll" href="#about" aria-label="Scroll to about Vaishnavi Construction">
            <span>Scroll to explore</span><span className="scroll-line" />
          </a>
        </section>

        <AboutShowcaseSection showReadMore={true} />

        <section className="services-section section-space" id="services" aria-labelledby="services-title">
          <div className="site-container">
            <div className="section-heading section-heading-centered" data-reveal="fade-up">
              <p className="eyebrow"><span /> Our services</p>
              <h2 id="services-title">From first plan to <em>final handover.</em></h2>
              <p>One trusted partner to bring the moving parts of your building project together.</p>
            </div>
            <div className="services-grid">
              <article
                className="service-card service-card-has-bg service-card-light-bg"
                id="pre-construction"
                data-reveal="fade-up"
                style={delayStyle(100)}
              >
                <img
                  className="service-card-bg"
                  src="/vaishnavi-preconstruction-bg.jpg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <div className="service-card-overlay" aria-hidden="true" />
                <div className="service-card-inner">
                  <div className="service-card-top">
                    <span className="service-icon"><Ruler size={24} aria-hidden="true" /></span>
                    <span className="service-number">01</span>
                  </div>
                  <p className="service-label">Before the build</p>
                  <h3>Pre-construction</h3>
                  <p className="service-description">
                    Start with a clearer path forward. We help bring the early planning and project requirements into focus before work begins.
                  </p>
                  <a className="service-link" href="#contact" aria-label="Discuss pre-construction services">
                    Start with a plan <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </article>
              <article
                className="service-card service-card-featured service-card-has-bg service-card-dark-bg"
                id="construction"
                data-reveal="fade-up"
                style={delayStyle(220)}
              >
                <img
                  className="service-card-bg"
                  src="/vaishnavi-construction-bg.jpg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <div className="service-card-overlay" aria-hidden="true" />
                <div className="service-card-inner">
                  <div className="service-card-top">
                    <span className="service-icon"><HardHat size={24} aria-hidden="true" /></span>
                    <span className="service-number">02</span>
                  </div>
                  <p className="service-label">Bringing it to life</p>
                  <h3>Construction</h3>
                  <p className="service-description">
                    A turnkey, one-stop approach to construction—coordinating the journey from the first steps on site through to completion.
                  </p>
                  <a className="service-link" href="#contact" aria-label="Discuss construction services">
                    Build with us <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
            <div className="services-note" data-reveal="fade-up" style={delayStyle(280)}>
              <Layers3 size={18} aria-hidden="true" />
              <span>One coordinated team. A more confident project journey.</span>
            </div>
          </div>
        </section>

        <section className="founder-section section-space" id="founder" aria-labelledby="founder-title">
          <div className="site-container founder-grid">
            <FounderPortrait />
            <div className="founder-copy" data-reveal="fade-left" style={delayStyle(140)}>
              <h2 id="founder-title">Leadership</h2>
              <div className="founder-rating" aria-label="5 out of 5 client trust rating">
                <span className="founder-stars" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                  ))}
                </span>
                <span className="founder-rating-text">91% Repetitive Clients · Trusted by 190+ Industries</span>
              </div>
              <p className="founder-quote">
                Vaishnavi Construction, established in 2015, is a fast-growing company providing turnkey, one-stop solutions to customers in constructing any kind of project. At Vaishnavi Construction, we understand the complex challenges that our customers face as they conceptualize, plan, and execute their building projects. We also know how important it is to get it right the first time. We are one of the fastest-growing construction firms with an annual turnover of ₹50 Cr, located at Bhiwadi, Haryana.
              </p>
              <p className="founder-quote founder-quote-secondary">
                As an industry professional, our experienced and dedicated team of strong and efficient Architects, Structural Designers, Project Managers, and Execution Team provides clients with innovative and protective engineering solutions, adding value from start to finish.
              </p>
              <div className="founder-meta">
                <strong>Uma Datt Mishra</strong>
                <span>Founder &amp; Managing Director · Vaishnavi Construction</span>
              </div>
            </div>
          </div>
        </section>

        <VisionMissionSection />

        <section className="safety-section section-space" id="safety" aria-labelledby="safety-title">
          <img
            className="safety-bg"
            src="/vaishnavi-safety-bg.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
          <div className="safety-shade" aria-hidden="true" />
          <div className="site-container safety-grid">
            <div className="safety-header" data-reveal="fade-up">
              <p className="eyebrow eyebrow-light"><span /> Our goal: zero accidents</p>
              <h2 id="safety-title">
                Safety is a value that is <em>fundamental to our culture.</em>
              </h2>
              <div className="safety-badge">
                <ShieldCheck size={22} aria-hidden="true" />
                <span>
                  <strong>Stop-work authority</strong>
                  <small>If it&apos;s not safe, don&apos;t do it.</small>
                </span>
              </div>
            </div>
            <div className="safety-copy" data-reveal="fade-up" style={delayStyle(160)}>
              <p>
                VC has earned an industry-leading record of achieving zero lost-time incidents on projects worldwide. Year after year, our zero accidents philosophy helps put our safety performance right at the top of the industry.
              </p>
              <p>
                At VC, we believe that every accident, and therefore every injury is preventable, and we embed that philosophy into every project through a combination of technical field procedures and ongoing training programs. Every employee has stop-work authority—if it&apos;s not safe, don&apos;t do it. We also ask our subcontractors and partners to adopt our commitment to safety and health.
              </p>
            </div>
          </div>
        </section>

        <section className="projects-section section-space" id="projects" aria-labelledby="projects-title">
          <div className="site-container">
            <div className="projects-heading" data-reveal="fade-up">
              <div>
                <p className="eyebrow"><span /> Projects · Our work</p>
                <h2 id="projects-title">Vaishnavi <em>Construction Company</em></h2>
              </div>
              <a className="button projects-view-more" href="/contact">
                View More <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="project-grid">
              {projectImages.map((project, index) => (
                <div
                  className="project-image-card"
                  key={project.src}
                  data-reveal="fade-up"
                  style={delayStyle((index % 3) * 90)}
                >
                  <img
                    src={project.src}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="team-section section-space" id="team" aria-labelledby="team-title">
          <div className="site-container">
            <div className="section-heading section-heading-centered" data-reveal="fade-up">
              <h2 id="team-title">Our <em>Team</em></h2>
            </div>
            <div className="team-grid">
              {teamPhotos.map((member, index) => (
                <TeamPhotoCard
                  key={member.src}
                  src={member.src}
                  alt={member.alt}
                  delayMs={index * 90}
                />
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
