import hero from "../assets/hero.webp";

export const Hero = () => {
  return (
    <section className="hero">
      <img src={hero} alt="Hero" className="hero-img" />
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-subtitle">Welcome To Yasica Home Decor</p>

        <h1 className="hero-title">We Craft Comfort, Like A Mother.</h1>

        <button className="hero-btn">Request Appointment</button>
      </div>
    </section>
  );
};
