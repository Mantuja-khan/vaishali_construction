import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

import {
  FloatingActions,
  SiteFooter,
  SiteHeader,
  delayStyle,
  useScrollReveal,
} from "../components/SiteChrome";

const galleryImageModules = import.meta.glob(
  [
    "../assets/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
    "!../assets/MS VECTUS POLYMERS PVT. LTD/*",
    "!../assets/machinery/*",
    "!../assets/images/*",
  ],
  { eager: true, import: "default" },
);

const EXCLUDED_FOLDERS = new Set(["MS VECTUS POLYMERS PVT. LTD", "machinery", "images"]);

function cleanFolderHeading(rawName) {
  // Strip stray trailing download/copy suffix ("1" or ".1") from WhatsApp/ZIP folder names
  return rawName.replace(/\.?1$/, "").trim();
}

function getFilterLabel(heading) {
  const short = heading.split(/[.,]/)[0].trim();
  return short.length > 34 ? `${short.slice(0, 32).trim()}…` : short;
}

function buildGalleryGroups() {
  const grouped = new Map();

  for (const [filePath, src] of Object.entries(galleryImageModules)) {
    const normalized = filePath.replace(/\\/g, "/");
    const parts = normalized.split("/");
    if (parts.length < 4) continue;

    const folderName = parts[parts.length - 2];
    const fileName = parts[parts.length - 1];
    if (EXCLUDED_FOLDERS.has(folderName)) continue;

    if (!grouped.has(folderName)) {
      grouped.set(folderName, []);
    }
    grouped.get(folderName).push({ fileName, src });
  }

  return Array.from(grouped.entries())
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
    .map(([folderName, items], idx) => {
      const heading = cleanFolderHeading(folderName);
      const sortedItems = items
        .sort((a, b) =>
          a.fileName.localeCompare(b.fileName, undefined, { numeric: true, sensitivity: "base" }),
        )
        .map((item, imgIdx) => ({
          ...item,
          alt: `${heading} — Photo ${imgIdx + 1}`,
          index: imgIdx,
        }));

      return {
        id: `gallery-group-${idx + 1}`,
        folderName,
        heading,
        filterLabel: getFilterLabel(heading),
        images: sortedItems,
      };
    });
}

const galleryGroups = buildGalleryGroups();
const totalPhotoCount = galleryGroups.reduce((sum, group) => sum + group.images.length, 0);

export default function GalleryPage() {
  const revealReady = useScrollReveal();
  const [activeGroupId, setActiveGroupId] = useState("all");
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    document.title = "Gallery | Vaishnavi Construction";
  }, []);

  const visibleGroups = useMemo(() => {
    if (activeGroupId === "all") return galleryGroups;
    return galleryGroups.filter((g) => g.id === activeGroupId);
  }, [activeGroupId]);

  const activeLightboxGroup = lightbox
    ? galleryGroups.find((g) => g.id === lightbox.groupId) || null
    : null;
  const activeLightboxImage =
    activeLightboxGroup && lightbox
      ? activeLightboxGroup.images[lightbox.imageIndex] || null
      : null;

  useEffect(() => {
    if (!lightbox || !activeLightboxGroup) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowRight") {
        setLightbox((prev) => {
          if (!prev) return null;
          const total = activeLightboxGroup.images.length;
          return { ...prev, imageIndex: (prev.imageIndex + 1) % total };
        });
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) => {
          if (!prev) return null;
          const total = activeLightboxGroup.images.length;
          return { ...prev, imageIndex: (prev.imageIndex - 1 + total) % total };
        });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox, activeLightboxGroup]);

  const stepLightbox = (delta) => {
    if (!activeLightboxGroup) return;
    const total = activeLightboxGroup.images.length;
    setLightbox((prev) =>
      prev ? { ...prev, imageIndex: (prev.imageIndex + delta + total) % total } : null,
    );
  };

  return (
    <>
      <main id="top" className={revealReady ? "reveal-ready" : undefined}>
        <SiteHeader activeRoute="gallery" headerTone="dark-hero" />

        <section className="page-cta-hero" aria-labelledby="gallery-hero-title">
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
              <span aria-current="page">Gallery</span>
            </nav>
            <p className="eyebrow eyebrow-light hero-animate" style={delayStyle(100)}>
              <span /> Site photography · {galleryGroups.length} Sites · {totalPhotoCount} Photos
            </p>
            <h1 id="gallery-hero-title" className="hero-animate" style={delayStyle(180)}>
              Our <em>Gallery</em>
            </h1>
            <p className="page-cta-hero-copy hero-animate" style={delayStyle(260)}>
              Browse real on-site photographs from our industrial, warehouse, and civil construction projects organized by site.
            </p>
            <div className="page-cta-actions hero-animate" style={delayStyle(340)}>
              <a className="button button-primary" href="#gallery-collection">
                Browse photos <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Link className="button button-text-light" to="/contact">
                Discuss your project <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="gallery-section section-space" id="gallery-collection" aria-label="Project photo gallery">
          <div className="site-container">
            <div className="gallery-filter-bar" role="tablist" aria-label="Filter gallery by project folder">
              <button
                type="button"
                role="tab"
                aria-selected={activeGroupId === "all"}
                className={`gallery-filter-btn${activeGroupId === "all" ? " is-active" : ""}`}
                onClick={() => setActiveGroupId("all")}
              >
                All Sites ({totalPhotoCount})
              </button>
              {galleryGroups.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={activeGroupId === group.id}
                  title={group.heading}
                  className={`gallery-filter-btn${activeGroupId === group.id ? " is-active" : ""}`}
                  onClick={() => setActiveGroupId(group.id)}
                >
                  {group.filterLabel} ({group.images.length})
                </button>
              ))}
            </div>

            <div className="gallery-groups">
              {visibleGroups.map((group) => (
                <section
                  key={group.id}
                  id={group.id}
                  className="gallery-group"
                  aria-labelledby={`${group.id}-heading`}
                >
                  <div className="gallery-group-header">
                    <div>
                      <p className="eyebrow">
                        <span /> Project Site
                      </p>
                      <h2 id={`${group.id}-heading`} className="gallery-group-title">
                        {group.heading}
                      </h2>
                    </div>
                    <span className="gallery-group-count">
                      {group.images.length} {group.images.length === 1 ? "Photo" : "Photos"}
                    </span>
                  </div>

                  <div className="gallery-grid">
                    {group.images.map((image, idx) => (
                      <button
                        key={image.src}
                        type="button"
                        className="gallery-card"
                        aria-label={`Open ${image.alt}`}
                        onClick={() =>
                          setLightbox({
                            groupId: group.id,
                            imageIndex: idx,
                          })
                        }
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="gallery-card-overlay" aria-hidden="true">
                          <Expand size={18} />
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>

      {activeLightboxGroup && activeLightboxImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxImage.alt}
          onClick={() => setLightbox(null)}
        >
          <div className="gallery-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="gallery-lightbox-top">
              <div className="gallery-lightbox-meta">
                <strong>{activeLightboxGroup.heading}</strong>
                <span>
                  {activeLightboxImage.index + 1} / {activeLightboxGroup.images.length}
                </span>
              </div>
              <button
                type="button"
                className="gallery-lightbox-close"
                aria-label="Close image viewer"
                onClick={() => setLightbox(null)}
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
              <img src={activeLightboxImage.src} alt={activeLightboxImage.alt} />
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
