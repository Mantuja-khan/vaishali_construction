import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, Search, Wrench, X } from "lucide-react";

import {
  FloatingActions,
  SiteFooter,
  SiteHeader,
  delayStyle,
  useScrollReveal,
} from "../components/SiteChrome";

const machineryImageModules = import.meta.glob(
  "../assets/machinery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" },
);

const machineryPhotos = Object.entries(machineryImageModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
  .map(([, src], idx) => ({
    src,
    alt: `Vaishnavi Construction machinery and equipment — Photo ${idx + 1}`,
    index: idx,
  }));

const machineryList = [
  { sno: "1", name: "Automatic concrete mixer batching plant (22 cum/hrs.)", qty: "01 Nos" },
  { sno: "2", name: "Mini Automatic concrete mixer batching plant (15 cum/hrs.)", qty: "01 Nos" },
  { sno: "3", name: "Concrete Pump", qty: "02 Nos" },
  { sno: "4", name: "Concrete mixer without hopper (Diesel)", qty: "03 Nos" },
  { sno: "5", name: "Concrete mixer without hopper (Motorized)", qty: "07 Nos" },
  { sno: "6", name: "Concrete mixer with hopper (Motorized)", qty: "02 Nos" },
  { sno: "7", name: "Tractor trolly", qty: "05 Nos" },
  { sno: "8", name: "Pick up", qty: "03 Nos" },
  { sno: "9", name: "Excavator (JCB)", qty: "02 Nos" },
  { sno: "10", name: "Earth Compactor", qty: "02 Nos" },
  { sno: "11", name: "Bar cutting machine", qty: "04 Nos" },
  { sno: "12", name: "Bar bending machine", qty: "04 Nos" },
  { sno: "13", name: "Monkey lift", qty: "07 Nos" },
  { sno: "14", name: "Welding machine", qty: "05 Nos" },
  { sno: "15", name: "Digital theodolite machine", qty: "05 Nos" },
  { sno: "16", name: "Manual theodolite machine", qty: "03 Nos" },
  { sno: "17", name: "Auto level machine", qty: "05 Nos" },
  { sno: "18", name: "Total station", qty: "01 Nos" },
  { sno: "19", name: "Hilti machine", qty: "14 Nos" },
  { sno: "20", name: "Concrete cutter machine", qty: "02 Nos" },
  { sno: "21", name: "Big kota stone cutter", qty: "01 Nos" },
  { sno: "22", name: "Grinder machine", qty: "07 Nos" },
  { sno: "23", name: "Hand grinder machine", qty: "05 Nos" },
  { sno: "24", name: "Gas cutter machine", qty: "05 Nos" },
  { sno: "25", name: "Hammer drill machine", qty: "04 Nos" },
  { sno: "26", name: "Rebound hammer machine", qty: "05 Nos" },
  { sno: "27", name: "Rotary marble cutting machine", qty: "12 Nos" },
  { sno: "28", name: "Vibrator machine", qty: "10 Nos" },
  { sno: "29", name: "2.0 HP motor (Tullu Pump)", qty: "07 Nos" },
  { sno: "30", name: "1.5 HP motor (Tullu Pump)", qty: "10 Nos" },
  { sno: "31", name: "1.0 HP motor (Tullu Pump)", qty: "07 Nos" },
  { sno: "32", name: "Vacuum De-watering flooring trimix machine", qty: "05 Nos" },
  { sno: "33", name: "Groove cutting machine for floor", qty: "04 Nos" },
  { sno: "34", name: "Surface vibrator", qty: "05 Nos" },
  { sno: "—", name: "Safety accessories (Helmets, shoes, gloves, net etc.)", qty: "Adequate" },
  { sno: "35", name: "Shuttering material for slab", qty: "1.0 Lacs sqft" },
  { sno: "36", name: "Scaffolding material (Prop, ledger, Standard)", qty: "900 Rmt" },
  { sno: "37", name: "Container cabin for site office", qty: "05 Nos" },
  { sno: "38", name: "Cube testing machine", qty: "02 Nos" },
  { sno: "39", name: "Cube mold", qty: "48 Nos" },
  { sno: "40", name: "Digital balance", qty: "02 Nos" },
  { sno: "41", name: "Slump cones", qty: "02 Nos" },
  { sno: "42", name: "Generator", qty: "06 Nos" },
];

export default function MachineryPage() {
  const revealReady = useScrollReveal();
  const [query, setQuery] = useState("");
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  useEffect(() => {
    document.title = "Machinery | Vaishnavi Construction";
  }, []);

  useEffect(() => {
    if (activePhotoIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActivePhotoIndex(null);
      } else if (e.key === "ArrowRight") {
        setActivePhotoIndex((prev) =>
          prev === null ? null : (prev + 1) % machineryPhotos.length,
        );
      } else if (e.key === "ArrowLeft") {
        setActivePhotoIndex((prev) =>
          prev === null ? null : (prev - 1 + machineryPhotos.length) % machineryPhotos.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activePhotoIndex]);

  const activePhoto =
    activePhotoIndex !== null ? machineryPhotos[activePhotoIndex] || null : null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return machineryList;
    return machineryList.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.sno.toLowerCase().includes(q) ||
        item.qty.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <>
      <main id="top" className={revealReady ? "reveal-ready" : undefined}>
        <SiteHeader activeRoute="machinery" headerTone="dark-hero" />

        <section className="page-cta-hero" aria-labelledby="machinery-hero-title">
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
              <span aria-current="page">Machinery</span>
            </nav>
            <p className="eyebrow eyebrow-light hero-animate" style={delayStyle(100)}>
              <span /> Technology &amp; fleet
            </p>
            <h1 id="machinery-hero-title" className="hero-animate" style={delayStyle(180)}>
              In-House Plant &amp; <em>Machineries</em>
            </h1>
            <p className="page-cta-hero-copy hero-animate" style={delayStyle(260)}>
              Modern tools, concrete batching plants, heavy equipment, and precision testing gear enabling reliable turnkey execution on every site.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <a className="button button-primary" href="#equipment-list">
                View equipment list <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link className="button button-text-light" to="/contact">
                Discuss your project <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="machinery-intro section-space" aria-labelledby="machinery-intro-title">
          <div className="site-container">
            <div className="machinery-intro-grid" data-reveal="fade-up">
              <div>
                <p className="eyebrow"><span /> Our capability</p>
                <h2 id="machinery-intro-title">Powered by modern <em>construction technology.</em></h2>
              </div>
              <div className="machinery-intro-copy">
                <p>
                  With our commitment to providing the best service to our customers, we have been at the forefront of technological innovations in the construction industry with high-quality tools and machinery employed for job completion. With over 10 years of experience in the industry, we have been building quality structures backed by reliable, high-grade equipment.
                </p>
                <p>
                  We have heavily invested in the latest technology, machinery, and tools required for commercial, industrial, and residential construction. Across every aspect of our business—from construction and development to add-on and customer services—we deploy the latest technological options available in the field. How good our services are can be gauged from the fact that our customers continue to trust us for their future projects.
                </p>
              </div>
            </div>
          </div>
        </section>

        {machineryPhotos.length > 0 && (
          <section
            className="gallery-section section-space"
            id="machinery-photos"
            aria-labelledby="machinery-photos-title"
          >
            <div className="site-container">
              <div className="gallery-group-header" data-reveal="fade-up">
                <div>
                  <p className="eyebrow">
                    <span /> On-site fleet
                  </p>
                  <h2 id="machinery-photos-title" className="gallery-group-title">
                    Machinery
                  </h2>
                </div>
                <span className="gallery-group-count">
                  {machineryPhotos.length} {machineryPhotos.length === 1 ? "Photo" : "Photos"}
                </span>
              </div>
              <div className="gallery-grid" data-reveal="fade-up" style={delayStyle(80)}>
                {machineryPhotos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    className="gallery-card"
                    aria-label={`Open ${photo.alt}`}
                    onClick={() => setActivePhotoIndex(idx)}
                  >
                    <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                    <span className="gallery-card-overlay" aria-hidden="true">
                      <Expand size={18} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="machinery-table-section section-space" id="equipment-list" aria-labelledby="equipment-list-title">
          <div className="site-container">
            <div className="machinery-toolbar" data-reveal="fade-up">
              <div className="machinery-toolbar-title">
                <span className="machinery-badge-icon" aria-hidden="true">
                  <Wrench size={20} />
                </span>
                <div>
                  <h2 id="equipment-list-title">In-House Plant &amp; Machineries</h2>
                  <p>Showing {filtered.length} of {machineryList.length} equipment entries</p>
                </div>
              </div>
              <label className="machinery-search">
                <Search size={16} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search equipment (e.g. JCB, Pump, Hilti)..."
                  aria-label="Search machinery list"
                />
              </label>
            </div>

            <div className="machinery-table-wrap" data-reveal="fade-up" style={delayStyle(100)}>
              <table className="machinery-table">
                <thead>
                  <tr>
                    <th scope="col" className="col-sno">S.No.</th>
                    <th scope="col">Name of Equipment</th>
                    <th scope="col" className="col-qty">Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="machinery-empty">
                        No equipment matched &ldquo;{query}&rdquo;.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((item) => (
                      <tr
                        key={`${item.sno}-${item.name}`}
                        className={item.sno === "—" ? "machinery-row-highlight" : undefined}
                      >
                        <td className="col-sno">{item.sno}</td>
                        <td className="col-name">{item.name}</td>
                        <td className="col-qty">{item.qty}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>

      {activePhoto && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt}
          onClick={() => setActivePhotoIndex(null)}
        >
          <div className="gallery-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="gallery-lightbox-top">
              <div className="gallery-lightbox-meta">
                <strong>Machinery</strong>
                <span>
                  {activePhoto.index + 1} / {machineryPhotos.length}
                </span>
              </div>
              <button
                type="button"
                className="gallery-lightbox-close"
                aria-label="Close image viewer"
                onClick={() => setActivePhotoIndex(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="gallery-lightbox-stage">
              <button
                type="button"
                className="gallery-lightbox-nav gallery-lightbox-prev"
                aria-label="Previous photo"
                onClick={() =>
                  setActivePhotoIndex((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + machineryPhotos.length) % machineryPhotos.length,
                  )
                }
              >
                <ChevronLeft size={24} />
              </button>
              <img src={activePhoto.src} alt={activePhoto.alt} />
              <button
                type="button"
                className="gallery-lightbox-nav gallery-lightbox-next"
                aria-label="Next photo"
                onClick={() =>
                  setActivePhotoIndex((prev) =>
                    prev === null ? null : (prev + 1) % machineryPhotos.length,
                  )
                }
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
