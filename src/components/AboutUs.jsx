import { StepCard } from "./StepCard";
import about1 from "../assets/about1.webp";
import about2 from "../assets/about2.webp";
import { steps } from "../data/Data";

export const AboutUs = () => {
  return (
    <>
      {/* How it Works — separate section */}
      <div className="section-how">
        <div className="how-heading">
          <h3 className="how-title">How it Works?</h3>
          <p className="how-subtitle">Your dream decor is just a call away</p>
        </div>

        <div className="how-grid">
          {steps.map((step, index) => (
            <div
              key={step.number}
              /* md:mt-24 applies the jump on desktop, mobile-no-mt removes it on mobile */
              className={index % 2 !== 0 ? "md:mt-24 mobile-no-mt" : ""}
            >
              <StepCard {...step} />
            </div>
          ))}
        </div>
      </div>
      {/* About Us — separate section */}
      <div className="about-container">
        <div className="about-content-wrapper">
          <h3 className="about-title">About us</h3>
          <p className="about-description">
            At <span className="aboutUs_span">Yasica Home Decor</span>, we
            believe that every space tells a story one of warmth, elegance, and
            personal style. Based in the
            <span className="aboutUs_span">heart of Kolkata</span>, we bring you
            a curated selection of premium home furnishings designed to
            transform your home or hotel into a haven of comfort and
            sophistication. <span className="aboutUs_span">Sourcing</span> only
            the finest <span className="aboutUs_span">textiles from</span>
            India's renowned hubs <span className="aboutUs_span">Surat</span> &
            <span className="aboutUs_span">Mumbai</span> also from
            <span className="aboutUs_span">Japan</span> our collection features
            luxurious curtains, plush bedsheets, cozy blankets, and soft,
            indulgent towels. Each piece reflects our dedication to quality,
            craftsmanship, and affordability, ensuring that style and comfort go
            hand in hand.
            <span className="aboutUs_span">
              Elevate your living experience with us.
            </span>
          </p>
        </div>

        <div className="about-image-wrapper">
          <img
            src={about1}
            alt="Yasica Interior"
            className="about-image about-image-primary"
          />
          <img
            src={about2}
            alt="Yasica Textiles"
            className="about-image about-image-secondary"
          />
        </div>
      </div>
    </>
  );
};
