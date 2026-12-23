import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  Phone,
  Rocket,
  Star,
  Target,
  X,
} from "lucide-react";

export function delayStyle(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}

export function useScrollReveal() {
  const [revealReady, setRevealReady] = useState(false);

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

  return revealReady;
}

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Pre-Construction", href: "/pre-construction" },
  { label: "Construction", href: "/construction" },
  { label: "Our Projects", href: "/projects" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

function NavDropdown({
  label,
  labelHref,
  items,
  isActive = false,
  onNavigate,
}: {
  label: string;
  labelHref?: string;
  items: { label: string; href: string }[];
  isActive?: boolean;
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
    if (
      open &&
      !pinnedRef.current &&
      window.matchMedia("(hover: hover) and (min-width: 901px)").matches
    ) {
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
      {labelHref ? (
        <div className="nav-dropdown-split">
          <Link
            to={labelHref}
            className={`nav-link${isActive ? " is-current" : ""}`}
            onClick={() => {
              pinnedRef.current = false;
              setOpen(false);
              onNavigate();
            }}
          >
            {label}
          </Link>
          <button
            type="button"
            className={`nav-dropdown-caret${isActive ? " is-current" : ""}`}
            aria-label={`Toggle ${label} submenu`}
            aria-expanded={open}
            aria-haspopup="menu"
            onClick={handleClick}
          >
            <ChevronDown size={14} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          className={`nav-link nav-dropdown-trigger${isActive ? " is-current" : ""}`}
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={handleClick}
        >
          <span>{label}</span>
          <ChevronDown size={14} aria-hidden="true" />
        </button>
      )}
      <div className="dropdown-panel" role="menu">
        {items.map((item) => {
          const isInternalRoute =
            item.href.startsWith("/") && !item.href.includes("#");
          return isInternalRoute ? (
            <Link
              key={item.href}
              to={item.href}
              role="menuitem"
              onClick={() => {
                pinnedRef.current = false;
                setOpen(false);
                onNavigate();
              }}
            >
              {item.label}
            </Link>
          ) : (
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
          );
        })}
      </div>
    </div>
  );
}

export function SiteHeader({
  activeRoute = "home",
  headerTone = "dark-hero",
}: {
  activeRoute?:
    | "home"
    | "about"
    | "machinery"
    | "director-message"
    | "pre-construction"
    | "construction"
    | "projects"
    | "career"
    | "contact";
  headerTone?: "dark-hero" | "light-hero";
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHeaderSolid = scrolled || menuOpen;
  const useDarkLogo = isHeaderSolid || headerTone === "light-hero";

  return (
    <header
      className={`site-header${isHeaderSolid ? " is-scrolled" : ""}${headerTone === "light-hero" ? " is-light-hero" : ""}${menuOpen ? " is-menu-open" : ""}`}
    >
      <div className="site-container header-inner">
        <Link
          className="wordmark"
          to="/"
          onClick={closeMenu}
          aria-label="Vaishnavi Construction home"
        >
          <img
            className="brand-logo"
            src={useDarkLogo ? "/vaishnavi-logo.png" : "/vaishnavi-logo-light.png"}
            alt="Vaishnavi Construction — Builder Contractor & Engineers"
          />
        </Link>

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
          <Link
            className={`nav-link${activeRoute === "home" ? " is-current" : ""}`}
            to="/"
            onClick={closeMenu}
          >
            Home
          </Link>
          <NavDropdown
            label="About Us"
            labelHref="/about"
            isActive={
              activeRoute === "about" ||
              activeRoute === "machinery" ||
              activeRoute === "director-message"
            }
            items={[
              { label: "Machinery", href: "/machinery" },
              { label: "Director Message", href: "/director-message" },
            ]}
            onNavigate={closeMenu}
          />
          <NavDropdown
            label="Our Services"
            isActive={activeRoute === "pre-construction" || activeRoute === "construction"}
            items={[
              { label: "Pre Construction", href: "/pre-construction" },
              { label: "Construction", href: "/construction" },
              { label: "Ongoing Projects", href: "/projects" },
              { label: "Completed Projects", href: "/projects" },
            ]}
            onNavigate={closeMenu}
          />
          <Link
            className={`nav-link${activeRoute === "projects" ? " is-current" : ""}`}
            to="/projects"
            onClick={closeMenu}
          >
            Our Projects
          </Link>
          <Link
            className={`nav-link${activeRoute === "career" ? " is-current" : ""}`}
            to="/career"
            onClick={closeMenu}
          >
            Career
          </Link>
          <Link className="nav-contact" to="/contact" onClick={closeMenu}>
            Contact Us <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function AboutShowcaseSection({ showReadMore = true }: { showReadMore?: boolean }) {
  return (
    <section className="about-section section-space" id="about" aria-labelledby="about-title">
      <div className="site-container about-grid">
        <div className="about-copy" data-reveal="fade-up">
          <p className="eyebrow"><span /> Est. 2015 · Bhiwadi, Rajasthan</p>
          <h2 id="about-title">About our <em>company</em></h2>
          <p className="body-copy">
            Vaishnavi Construction, established in 2015, is a fast-growing company providing a turnkey, one-stop solution to customers in constructing any kind of project. At Vaishnavi Construction, we understand the complex challenges that our customers face as they conceptualize, plan, and execute their building projects. We also know how important it is to get it right the first time. We are a fast-growing construction firm with an annual turnover of ₹50 Cr, located in Bhiwadi, Rajasthan.
          </p>
          {showReadMore && (
            <Link className="button button-primary about-cta" to="/about">
              Read more <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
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
              <strong>190+</strong>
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

          <div className="turnover-card">
            <span>Growing with purpose</span>
            <strong>₹50 Cr</strong>
            <small>Annual turnover</small>
            <span className="turnover-line" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function VisionMissionSection() {
  return (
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
  );
}

function FounderPortrait() {
  return (
    <div className="founder-portrait-stage" data-reveal="fade-right">
      <img
        className="founder-portrait-img"
        src="/vaishnavi-founder.png"
        alt="Uma Datt Mishra, Founder and Managing Director of Vaishnavi Construction"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

export function LeadershipSection({ heading = "Leadership" }: { heading?: string }) {
  return (
    <section className="founder-section section-space" id="founder" aria-labelledby="founder-title">
      <div className="site-container founder-grid">
        <FounderPortrait />
        <div className="founder-copy" data-reveal="fade-left" style={delayStyle(140)}>
          <h2 id="founder-title">{heading}</h2>
          <div className="founder-rating" aria-label="5 out of 5 client trust rating">
            <span className="founder-stars" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span className="founder-rating-text">
              91% Repetitive Clients · Trusted by 190+ Industries
            </span>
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
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <img
        className="footer-bg-sketch"
        src="/vaishnavi-footer-bg.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
      <div className="footer-surface">
        <div className="site-container footer-grid">
          <div className="footer-col footer-brand" data-reveal="fade-up">
            <Link className="wordmark footer-wordmark" to="/" aria-label="Vaishnavi Construction home">
              <img
                className="brand-logo brand-logo-footer"
                src="/vaishnavi-logo-light.png"
                alt="Vaishnavi Construction — Builder Contractor & Engineers"
              />
            </Link>
            <p className="footer-about">
              We have 30 years of skills and knowledge of the Civil Construction industry to create buildings that are affordable and designed to meet every requirement and allowing industry of every type to achieve their needs.
            </p>
            <div className="footer-socials" aria-label="Social media">
              <a
                className="social-btn social-instagram"
                href="#contact"
                aria-label="Vaishnavi Construction on Instagram"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                className="social-btn social-facebook"
                href="#contact"
                aria-label="Vaishnavi Construction on Facebook"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                className="social-btn social-youtube"
                href="#contact"
                aria-label="Vaishnavi Construction on YouTube"
              >
                <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.6 15.6V8.4l6.24 3.6-6.24 3.6z" />
                </svg>
              </a>
              <a
                className="social-btn social-whatsapp"
                href="https://wa.me/919529928759"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vaishnavi Construction on WhatsApp"
              >
                <svg viewBox="0 0 32 32" width="19" height="19" fill="currentColor" aria-hidden="true">
                  <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3 29l6.77-1.78a12.75 12.75 0 0 0 6.24 1.6h.01c7.06 0 12.79-5.73 12.79-12.8 0-3.42-1.33-6.63-3.75-9.05A12.7 12.7 0 0 0 16.01 3.2zm0 23.43h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.57 10.57 0 0 1-1.62-5.65c0-5.86 4.77-10.62 10.63-10.62 2.84 0 5.5 1.11 7.51 3.11a10.56 10.56 0 0 1 3.11 7.51c0 5.86-4.77 10.63-10.62 10.63zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.09 1.3 3.3c.16.21 2.25 3.44 5.46 4.82.76.33 1.36.53 1.82.67.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z" />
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
          <a
            className="footer-top-link"
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Back to top"
          >
            Back to top <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  return (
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
  );
}
