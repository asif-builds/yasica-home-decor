import hero from "../assets/hero.webp";

export const Hero = () => {
  return (
    <section className="hero">
      <img src={hero} alt="Hero" className="hero-img" />
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="font-ballet text-white text-5xl">
          Welcome To Yasica Home Decor
        </p>
        <h1 className="font-ballet text-white text-5xl md:text-7xl leading-tight">
          We Craft Comfort, Like A Mother.
        </h1>

        <button className="hero-btn">Request Appointment</button>
      </div>
    </section>
  );
};
