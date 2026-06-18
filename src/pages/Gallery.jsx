import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { galleryImages } from "../data/Data";
import { FadeIn } from "../components/FadeIn";

const filters = [
  { label: "All", value: "all" },
  { label: "Curtains", value: "curtains" },
  { label: "Blinds", value: "blinds" },
  { label: "Upholstery", value: "upholstery" },
  { label: "Wallpapers", value: "wallpapers" },
  { label: "Floorings", value: "floorings" },
  { label: "Mattresses", value: "mattresses" },
];

export const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleImages, setVisibleImages] = useState(9);
  const [selectedImage, setSelectedImage] = useState(null);

  const filtered =
    activeFilter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  const loadMore = () => setVisibleImages((prev) => prev + 6);

  return (
    <>
      <Navbar />
      {selectedImage && (
        <div className="gallery-modal" onClick={() => setSelectedImage(null)}>
          <div
            className="gallery-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="gallery-modal-close"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>

            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="gallery-modal-image"
            />
          </div>
        </div>
      )}
      <section className="gallery-page">
        <div className="gallery-page-container">
          <FadeIn>
            <div className="gallery-heading">
              <p className="gallery-subtitle">Gallery</p>
              <h1 className="section-title">Our Work</h1>
              <p className="gallery-description">
                Explore our curated collection of premium home decor
                installations across Kolkata and beyond — from luxurious
                curtains to bespoke flooring.
              </p>
            </div>
          </FadeIn>

          {/* Filter Pills */}
          <FadeIn delay={0.1}>
            <div className="gallery-filters">
              {filters.map((f) => (
                <button
                  key={f.value}
                  className={`gallery-filter-btn ${activeFilter === f.value ? "gallery-filter-btn--active" : ""}`}
                  onClick={() => {
                    setActiveFilter(f.value);
                    setVisibleImages(9);
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Grid */}
          <FadeIn delay={0.2}>
            <div className="gallery-grid">
              {filtered.slice(0, visibleImages).map((image, index) => (
                <div
                  key={index}
                  className="gallery-card"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="gallery-image"
                    loading="lazy"
                  />
                  <div className="gallery-card-overlay">
                    <p className="gallery-card-title">{image.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="gallery-empty">
              <p>No images found for this category.</p>
            </div>
          )}

          {/* Load More */}
          {visibleImages < filtered.length && (
            <div className="gallery-load-wrapper">
              <button className="gallery-load-btn" onClick={loadMore}>
                Load More
              </button>
            </div>
          )}
        </div>
      </section>
      <FadeIn delay={0.2}>
        <Footer />
      </FadeIn>
    </>
  );
};
