import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { AboutUs } from "../components/AboutUs";
import { Footer } from "../components/Footer";
import { ProductsSection } from "../components/ProductsSection";
import { Testimonials } from "../components/Testimonials";
import { ContactUs } from "../components/ContactUs";
import { MapSection } from "../components/MapSection";

export const Home = () => {
  return (
    <div>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="about-us">
        <AboutUs />
      </section>

      <section id="products">
        <ProductsSection />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="contact-us">
        <ContactUs />
      </section>

      <MapSection />
      <Footer />
    </div>
  );
};
