import hero from "../assets/hero.webp";
import { useNavigate } from "react-router-dom";

export const Hero = () => {
  const navigate = useNavigate(); // ✅ MOVE INSIDE

  return (
    <section className="hero">
      <img
        src={hero}
        alt="Yasica Home Decor interior"
        width="2000"
        height="1333"
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="hero-img"
      />
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-subtitle">Welcome To Yasica Home Decor</p>

        <h1 className="hero-title">
          We Craft Comfort, Like A <br />
          Mother.
        </h1>

        <button
          className="hero-btn"
          onClick={() => navigate("/book?category=general")}
        >
          Request Appointment
        </button>
      </div>
    </section>
  );
};
