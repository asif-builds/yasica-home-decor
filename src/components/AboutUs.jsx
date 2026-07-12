import { StepCard } from "./StepCard";
import about1 from "../assets/Home/about1.webp";
import about2 from "../assets/Home/about2.webp";
import { steps } from "../data/steps.js";

export const AboutUs = () => {
  return (
    <>
      {/* How it Works — separate section */}
      <div className="section-how">
        <div className="how-heading">
          <p className="section-eyebrow ">
            Your dream decor is just a call away
          </p>
          <h3 className="section-title">How it Works?</h3>
        </div>

        <div className="how-grid">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`how-item ${
                index === 1 || index === 3 ? "how-item-offset" : ""
              }`}
            >
              <img
                src={step.image}
                alt={step.title}
                className="step-img"
                width="800"
                height="800"
              />

              <div className="step-content">
                <span className="step-number">{step.number}</span>

                <div className="step-text-group">
                  <h4 className="step-title">{step.title}</h4>

                  <p className="step-text">
                    Your vision, our expertise lets start with a chat.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* About Us — separate section */}
      <div className="about-container">
        <div className="about-content-wrapper">
          <h3 className="section-title mb-5">About us</h3>

          <p className="about-description">
            At <span className="aboutUs_span">Yasica Home Decor</span>, we
            believe that every space tells a story one of warmth, elegance, and
            personal style. Based in the
            <span className="aboutUs_span"> heart of Kolkata</span>, we bring
            you a curated selection of premium home furnishings designed to
            transform your home or hotel into a haven of comfort and
            sophistication. <span className="aboutUs_span">Sourcing</span> only
            the finest <span className="aboutUs_span">textiles from </span>
            India's renowned hubs <span className="aboutUs_span">Surat</span> &
            <span className="aboutUs_span"> Mumbai</span> also from
            <span className="aboutUs_span"> Japan</span> our collection features
            luxurious curtains, plush bedsheets, cozy blankets, and soft,
            indulgent towels. Each piece reflects our dedication to quality,
            craftsmanship, and affordability, ensuring that style and comfort go
            hand in hand.{" "}
            <span className="aboutUs_span">
              Elevate your living experience with us.
            </span>
          </p>
        </div>

        <div className="about-image-wrapper">
          <img
            src={about1}
            alt="Yasica Interior"
            width="2000"
            height="1333"
            loading="lazy"
            decoding="async"
            className="about-image about-image-primary"
          />
          <img
            src={about2}
            alt="Yasica Textiles"
            width="2000"
            height="2500"
            loading="lazy"
            decoding="async"
            className="about-image about-image-secondary"
          />
        </div>
      </div>
    </>
  );
};
