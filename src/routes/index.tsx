import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  ChevronRight,
  HardHat,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rocket,
  Ruler,
  ShieldCheck,
  Target,
  X,
} from "lucide-react";

import heroVideo from "../assets/15100633_3840_2160_30fps.webm";

const projectTypes = [
  {
    title: "Commercial spaces",
    category: "Built around your business",
    image: "/vaishnavi-commercial.png",
    alt: "Contemporary commercial building taking shape at a construction site",
  },
  {
    title: "Industrial facilities",
    category: "Made for everyday performance",
    image: "/vaishnavi-industrial.png",
    alt: "Industrial facility under construction with a strong steel structure",
  },
  {
    title: "Residential projects",
    category: "Designed for the way people live",
    image: "/vaishnavi-residential.png",
    alt: "Modern residential building framed by a welcoming landscaped setting",
  },
];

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

const marqueeItems = Array.from({ length: 10 }, (_, idx) => idx + 1);

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Pre-Construction", href: "#pre-construction" },
  { label: "Construction", href: "#construction" },
  { label: "Our Projects", href: "#projects" },
  { label: "Contact Us", href: "#contact" },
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

function delayStyle(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}

function NavDropdown({
  label,
  items,
  onNavigate,
}: {
  label: string;
  items: { label: string; href: string }[];
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<number | null>(null);
  const pinnedRef = useRef(false);

  const clearTimer = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const handleMouseEnter = () => {
    if (window.matchMedia("(hover: hover) and (min-width: 901px)").matches) {
      clearTimer();
      setOpen(true);
    }
  };

  const handleMouseLeave = () => {
    if (window.matchMedia("(hover: hover) and (min-width: 901px)").matches) {
      if (pinnedRef.current) return;
      clearTimer();
      closeTimer.current = window.setTimeout(() => setOpen(false), 150);
    }
  };

  const handleClick = () => {
    clearTimer();
    if (open && !pinnedRef.current && window.matchMedia("(hover: hover) and (min-width: 901px)").matches) {
      pinnedRef.current = true;
      return;
    }
    const next = !open;
    pinnedRef.current = next;
    setOpen(next);
  };

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        pinnedRef.current = false;
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      clearTimer();
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`nav-dropdown${open ? " is-open" : ""}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          pinnedRef.current = false;
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        className="nav-link nav-dropdown-trigger"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={handleClick}
      >
        <span>{label}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <div className="dropdown-panel" role="menu">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            role="menuitem"
            onClick={() => {
              pinnedRef.current = false;
              setOpen(false);
              onNavigate();
            }}
          >
            {item.label}
          </a>
        ))}
      </div>
    </div>
  );
}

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

const PRELOADER_LINE_1 = "VAISHNAVI".split("");
const PRELOADER_LINE_2 = "CONSTRUCTION".split("");

// Deterministic scattered offsets so SSR & client hydration always match cleanly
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

function BrandPreloader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"scatter" | "assemble" | "dock" | "done">("scatter");
  const markRef = useRef<HTMLImageElement | null>(null);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Start scatter -> assemble on the next painted frame so CSS transitions always fire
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
          // Land directly on the VC mark portion on the left side of the navbar logo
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [revealReady, setRevealReady] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    setRevealReady(true);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    targets.forEach((el) => observer.observe(el));

    const vh = window.innerHeight || 0;
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add("is-visible");
        observer.unobserve(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const isHeaderSolid = scrolled || menuOpen;

  return (
    <>
    {showPreloader && <BrandPreloader onDone={() => setShowPreloader(false)} />}
    <main className={`${revealReady ? "reveal-ready" : ""}${showPreloader ? " is-preloading" : ""}`.trim() || undefined}>
      <header className={`site-header${isHeaderSolid ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`}>
        <div className="site-container header-inner">
          <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Vaishnavi Construction home">
            <img
              className="brand-logo"
              src={isHeaderSolid ? "/vaishnavi-logo.png" : "/vaishnavi-logo-light.png"}
              alt="Vaishnavi Construction — Builder Contractor & Engineers"
            />
          </a>

          <button
            className="nav-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <nav
            id="main-navigation"
            className={`site-nav${menuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            <a className="nav-link is-current" href="#home" onClick={closeMenu}>Home</a>
            <a className="nav-link" href="#about" onClick={closeMenu}>About Us</a>
            <NavDropdown
              label="Our Services"
              items={[
                { label: "Pre-Construction", href: "#pre-construction" },
                { label: "Construction", href: "#construction" },
              ]}
              onNavigate={closeMenu}
            />
            <a className="nav-link" href="#projects" onClick={closeMenu}>Our Projects</a>
            <a className="nav-link" href="#contact" onClick={closeMenu}>Career</a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Contact Us <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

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
            <div><strong>Bhiwadi</strong><span>Rajasthan, India</span></div>
          </div>
        </div>
        <a className="hero-scroll" href="#about" aria-label="Scroll to about Vaishnavi Construction">
          <span>Scroll to explore</span><span className="scroll-line" />
        </a>
      </section>

      <section className="about-section section-space" id="about" aria-labelledby="about-title">
        <div className="site-container about-grid">
          <div className="about-copy" data-reveal="fade-up">
            <p className="eyebrow"><span /> Est. 2015 · Bhiwadi, Rajasthan</p>
            <h2 id="about-title">About our <em>company</em></h2>
            <p className="body-copy">
              Vaishnavi Construction, established in 2015, is a fast-growing company providing a turnkey, one-stop solution to customers in constructing any kind of project. At Vaishnavi Construction, we understand the complex challenges that our customers face as they conceptualize, plan, and execute their building projects. We also know how important it is to get it right the first time. We are a fast-growing construction firm with an annual turnover of ₹50 Cr, located in Bhiwadi, Rajasthan.
            </p>
            <a className="button button-primary about-cta" href="#pre-construction">
              Read more <ArrowRight size={16} aria-hidden="true" />
            </a>
            <div className="about-stats" aria-label="Company statistics">
              <div className="about-stat" data-reveal="fade-up" style={delayStyle(100)}>
                <strong>120+</strong>
                <span>Projects Completed</span>
              </div>
              <div className="about-stat" data-reveal="fade-up" style={delayStyle(200)}>
                <strong>11</strong>
                <span>Years of Expertise</span>
              </div>
              <div className="about-stat" data-reveal="fade-up" style={delayStyle(300)}>
                <strong>190</strong>
                <span>Trusted by Ind.</span>
              </div>
            </div>
          </div>
          <div className="about-visual" data-reveal="fade-left" style={delayStyle(150)}>
            <img
              src="/vaishnavi-about.png"
              alt="Indian construction team reviewing a project plan on site"
              loading="lazy"
              decoding="async"
            />
            <div className="about-image-caption">
              <span className="caption-icon"><Building2 size={20} aria-hidden="true" /></span>
              <span><strong>Built around your vision</strong><small>From the first plan to the finished build</small></span>
            </div>
            <div className="turnover-card">
              <span>Growing with purpose</span>
              <strong>₹50 Cr</strong>
              <small>Annual turnover</small>
              <span className="turnover-line" />
            </div>
          </div>
        </div>
      </section>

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

      <section className="vm-section section-space" id="vision-mission" aria-labelledby="vm-title">
        <div className="site-container">
          <div className="commitment-card" data-reveal="fade-up">
            <p className="eyebrow"><span /> Our commitment</p>
            <h2 id="vm-title">Our <em>Commitment</em></h2>
            <p className="commitment-copy">
              At Vaishnavi Construction, we are committed to transforming ideas into strong and sustainable structures. Since our inception in 2018, we have focused on delivering projects with precision, quality, and timely execution. The continued trust and repeat business from our clients reflect our dedication to excellence and customer satisfaction.
            </p>
          </div>

          <div className="vm-stack">
            <article className="vm-banner-wrap vm-banner-wrap-right" data-reveal="fade-right" style={delayStyle(100)}>
              <div className="vm-banner vm-banner-vision">
                <img
                  className="vm-banner-bg"
                  src="/vaishnavi-vision-bg.jpg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <div className="vm-banner-overlay vm-banner-overlay-vision" aria-hidden="true" />
                <div className="vm-icon-wrap" aria-hidden="true">
                  <Target size={44} strokeWidth={1.6} />
                </div>
                <div className="vm-text">
                  <h3>Our Vision</h3>
                  <p>
                    To be recognized as a leading and trusted civil construction company in India, delivering innovative, sustainable, and high-quality infrastructure solutions that create lasting value for our clients and communities. We aspire to contribute to the nation&apos;s growth by executing projects with excellence, integrity, and a commitment to safety, while continuously embracing modern technologies and best construction practices.
                  </p>
                </div>
              </div>
            </article>

            <article className="vm-banner-wrap vm-banner-wrap-left" data-reveal="fade-left" style={delayStyle(200)}>
              <div className="vm-banner vm-banner-mission">
                <img
                  className="vm-banner-bg"
                  src="/vaishnavi-mission-bg.jpg"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <div className="vm-banner-overlay vm-banner-overlay-mission" aria-hidden="true" />
                <div className="vm-text">
                  <h3>Our Mission</h3>
                  <p>
                    To become one of India&apos;s most trusted and preferred civil construction companies by delivering innovative, sustainable, and high-quality engineering solutions that contribute to the nation&apos;s infrastructure development while exceeding client expectations.
                  </p>
                </div>
                <div className="vm-icon-wrap" aria-hidden="true">
                  <Rocket size={44} strokeWidth={1.6} />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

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
            <a className="button projects-view-more" href="#our-works">
              View More <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="project-grid">
            {projectTypes.map((project, index) => (
              <article
                className="project-card"
                key={project.title}
                data-reveal="fade-up"
                style={delayStyle(index * 120)}
              >
                <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
                <div className="project-card-shade" aria-hidden="true" />
                <span className="project-index">0{index + 1} / 03</span>
                <div className="project-card-copy">
                  <p>{project.category}</p>
                  <h3>{project.title}</h3>
                </div>
                <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
              </article>
            ))}
          </div>
          <p className="project-note" data-reveal="fade-up" style={delayStyle(260)}>
            Illustrative project categories. Share your brief to discuss a project tailored to your needs.
          </p>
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

      <section className="works-marquee-section" id="our-works" aria-labelledby="our-works-title">
        <div className="site-container">
          <div className="section-heading section-heading-centered works-marquee-heading" data-reveal="fade-up">
            <p className="eyebrow"><span /> Execution in motion</p>
            <h2 id="our-works-title">Our <em>Works</em></h2>
          </div>
        </div>
        <div className="works-marquee-viewport" aria-label="Our works showcase gallery">
          <div className="works-marquee-track">
            <div className="works-marquee-group">
              {marqueeItems.map((num) => (
                <div className="works-marquee-item" key={`a-${num}`}>
                  <img
                    src="/vaishnavi-work-sketch.jpg"
                    alt={`Vaishnavi Construction work illustration ${num}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
            <div className="works-marquee-group" aria-hidden="true">
              {marqueeItems.map((num) => (
                <div className="works-marquee-item" key={`b-${num}`}>
                  <img
                    src="/vaishnavi-work-sketch.jpg"
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer" id="contact">
        <div className="footer-surface">
          <div className="site-container footer-grid">
            <div className="footer-col footer-brand" data-reveal="fade-up">
              <a className="wordmark footer-wordmark" href="#home" aria-label="Vaishnavi Construction home">
                <img
                  className="brand-logo brand-logo-footer"
                  src="/vaishnavi-logo-light.png"
                  alt="Vaishnavi Construction — Builder Contractor & Engineers"
                />
              </a>
              <p className="footer-about">
                We have 30 years of skills and knowledge of the Civil Construction industry to create buildings that are affordable and designed to meet every requirement and allowing industry of every type to achieve their needs.
              </p>
              <div className="footer-socials" aria-label="Social media">
                <a
                  className="social-btn"
                  href="#contact"
                  aria-label="Vaishnavi Construction on Facebook"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
                <a
                  className="social-btn"
                  href="#contact"
                  aria-label="Vaishnavi Construction on LinkedIn"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                    <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-col footer-links-col" data-reveal="fade-up" style={delayStyle(100)}>
              <h3 className="footer-heading">Quick Links</h3>
              <ul className="footer-links">
                {quickLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>
                      <ChevronRight size={14} aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col footer-contact-col" data-reveal="fade-up" style={delayStyle(200)}>
              <h3 className="footer-heading">Contact Us</h3>
              <p className="footer-company-name">VAISHNAVI CONSTRUCTION</p>

              <div className="footer-contact-group">
                <div className="footer-contact-item">
                  <span className="footer-contact-icon" aria-hidden="true"><MapPin size={15} /></span>
                  <div>
                    <strong>Registered Office</strong>
                    <span>TB 502 Capital Galleria, Bhiwadi, Alwar, Rajasthan 301019.</span>
                  </div>
                </div>

                <div className="footer-contact-item">
                  <span className="footer-contact-icon" aria-hidden="true"><Building2 size={15} /></span>
                  <div>
                    <strong>Corporate Office</strong>
                    <span>TA-437, 438 &amp; 439, Capital High Street, Phool Bagh, Bhiwadi, Alwar, Rajasthan 301019.</span>
                  </div>
                </div>

                <div className="footer-contact-item">
                  <span className="footer-contact-icon" aria-hidden="true"><Mail size={15} /></span>
                  <div>
                    <strong>Email Us</strong>
                    <a href="mailto:vaishnavi@vaishnaviconstruction.info">
                      vaishnavi@vaishnaviconstruction.info
                    </a>
                  </div>
                </div>

                <div className="footer-contact-item">
                  <span className="footer-contact-icon" aria-hidden="true"><Phone size={15} /></span>
                  <div>
                    <strong>Call Us</strong>
                    <div className="footer-phones">
                      <a href="tel:+919529928759">+91-9529928759</a>
                      <span aria-hidden="true">, </span>
                      <a href="tel:+919588859064">+91-9588859064</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="site-container footer-bottom">
            <span>© {new Date().getFullYear()} Vaishnavi Construction. All rights reserved.</span>
            <a className="footer-top-link" href="#home" aria-label="Back to top">
              Back to top <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </main>

      <div className="floating-actions" aria-label="Quick contact">
        <a
          className="fab-btn fab-call"
          href="tel:+919529928759"
          aria-label="Call Vaishnavi Construction"
        >
          <span className="fab-tooltip">Call Us</span>
          <svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor" aria-hidden="true">
            <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.36 11.36 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01l-2.2 2.2z" />
          </svg>
        </a>
        <a
          className="fab-btn fab-whatsapp"
          href="https://wa.me/919529928759"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Vaishnavi Construction on WhatsApp"
        >
          <span className="fab-tooltip">WhatsApp</span>
          <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
            <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3 29l6.77-1.78a12.75 12.75 0 0 0 6.24 1.6h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.63-3.75-9.05A12.7 12.7 0 0 0 16.01 3.2zm0 23.43h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.57 10.57 0 0 1-1.62-5.65c0-5.86 4.77-10.62 10.63-10.62 2.84 0 5.5 1.11 7.51 3.11a10.56 10.56 0 0 1 3.11 7.51c0 5.86-4.77 10.63-10.62 10.63zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.09 1.3 3.3c.16.21 2.25 3.44 5.46 4.82.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z" />
          </svg>
        </a>
      </div>
    </>
  );
}
