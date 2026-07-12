import { useState } from "react";
import { FaGoogle } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { testimonials } from "../data/testimonials.js";

export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(1);

  const getVisible = () => {
    const len = testimonials.length;
    return [
      testimonials[(activeIndex - 1 + len) % len],
      testimonials[activeIndex],
      testimonials[(activeIndex + 1) % len],
    ];
  };

  const visible = getVisible();

  return (
    <section className="testi-section">
      <div className="testi-container">
        <p className="section-eyebrow">WHAT OUR CLIENTS SAY</p>
        <h2 className="section-title testi-title">
          Trusted by Homes Across India
        </h2>

        <div className="testi-track">
          <button
            className="testi-arrow"
            onClick={() =>
              setActiveIndex(
                (i) => (i - 1 + testimonials.length) % testimonials.length,
              )
            }
            aria-label="Previous"
          >
            &lt;
          </button>

          {visible.map((t, i) => (
            <div
              key={t.number + t.name}
              className={`testi-card ${i === 1 ? "testi-card--active" : "testi-card--side"}`}
              onClick={() => {
                if (i === 0)
                  setActiveIndex(
                    (idx) =>
                      (idx - 1 + testimonials.length) % testimonials.length,
                  );
                if (i === 2)
                  setActiveIndex((idx) => (idx + 1) % testimonials.length);
              }}
            >
              <div className="testi-card-inner">
                <div className="testi-google">
                  <FaGoogle className="testi-google-icon" />
                  <span>Google Review</span>
                </div>

                <div className="testi-stars">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <FaStar key={si} className="testi-star" />
                  ))}
                </div>

                <p className="testi-review">"{t.review}"</p>

                <span className="testi-name">— {t.name}</span>
              </div>
            </div>
          ))}

          <button
            className="testi-arrow"
            onClick={() => setActiveIndex((i) => (i + 1) % testimonials.length)}
            aria-label="Next"
          >
            &gt;
          </button>
        </div>

        <div className="testi-dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testi-dot ${i === activeIndex ? "testi-dot--active" : ""}`}
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

        <a
          href="https://www.google.com/search?q=yasica+kolkata+store&sca_esv=69714617a512e5ac&rlz=1C1RXQR_enIN1124IN1124&sxsrf=ANbL-n5a1gcemyVFlmrnpd5bfHOlpwd9cg%3A1781514520366&ei=GMEvaqvqFavLseMP4LTliAY&biw=2560&bih=1317&oq=yasica+kolkatra&gs_lp=Egxnd3Mtd2l6LXNlcnAiD3lhc2ljYSBrb2xrYXRyYSoCCAEyBxAhGAoYoAEyBxAhGAoYoAEyBxAhGAoYoAEyBxAhGAoYoAFIoiZQkA9Y5hZwAngBkAEAmAGkAaABpAiqAQMwLji4AQHIAQD4AQGYAgqgAtUIwgIKEAAYRxjWBBiwA8ICDhAAGOQCGNYEGLAD2AEBwgIaEC4Y3AYYuAYY2gYY2AIY5QQYyAMYsAPYAQHCAgcQABiABBgNwgIHEC4YgAQYDcICBhAAGB4YDcICCBAAGAUYHhgNmAMA4gMFEgExIECIBgGQBg-6BgYIARABGAmSBwMyLjigB_ossgcDMC44uAfMCMIHBTAuNS41yAcbgAgB&sclient=gws-wiz-serp#lrd=0x39f89f1eda16f4e5:0x58fa14d0aed3c58e,1,,,,"
          target="_blank"
          rel="noopener noreferrer"
          className="testi-more-btn"
        >
          View More Reviews
        </a>
      </div>
    </section>
  );
};
