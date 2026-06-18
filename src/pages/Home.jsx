import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { AboutUs } from "../components/AboutUs";
import { Footer } from "../components/Footer";
import { ProductsSection } from "../components/ProductsSection";
import { Testimonials } from "../components/Testimonials";
import { ContactUs } from "../components/ContactUs";
import { MapSection } from "../components/MapSection";
import { FadeIn } from "../components/FadeIn";
import { ValuesSection } from "../components/ValuesSection";

export const Home = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const sectionId = location.state?.scrollTo;

    if (!sectionId) return;

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
    });
    navigate("/", { replace: true, state: null });
  }, [location.state, navigate]);

  return (
    <div>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="about-us" className="bg-brand-light">
        <FadeIn>
          <AboutUs />
        </FadeIn>
      </section>

      <section id="products" className="bg-brand-cream">
        <FadeIn delay={0.1}>
          <ProductsSection />
        </FadeIn>
      </section>
      <section id="ValuesSection" className="bg-brand-cream">
        <FadeIn delay={0.2}>
          <ValuesSection />
        </FadeIn>
      </section>

      <section id="testimonials" className="bg-brand-cream">
        <FadeIn delay={0.2}>
          <Testimonials />
        </FadeIn>
      </section>

      <section id="contact-us" className="bg-brand-light">
        <FadeIn delay={0.3}>
          <ContactUs />
        </FadeIn>
      </section>

      <section className="bg-brand-light">
        <FadeIn delay={0.4}>
          <MapSection />
        </FadeIn>
      </section>

      <FadeIn delay={0.4}>
        <Footer />
      </FadeIn>
    </div>
  );
};
