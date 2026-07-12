import { useParams } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ContactUs } from "../components/ContactUs";
import { MapSection } from "../components/MapSection";
import { ProductCarousel } from "../components/ProductCarousel";
import { FabricGuide } from "../components/FabricGuide";
import { FadeIn } from "../components/FadeIn";
import { productData } from "../data/Data";

export const ProductPage = () => {
  const { slug } = useParams();

  const product = productData[slug];

  if (!product) {
    return (
      <div className="flex h-screen items-center justify-center text-2xl font-serif">
        Product not found
      </div>
    );
  }

  return (
    <>
      <Navbar />

      {/* Product Catalog */}
      <FadeIn>
        <ProductCarousel product={product} slug={slug} />
      </FadeIn>

      {/* Fabric Guide */}
      <FadeIn delay={0.15}>
        <FabricGuide product={product} />
      </FadeIn>

      {/* Contact */}
      <section id="contact-us" className="bg-brand-light">
        <FadeIn delay={0.25}>
          <ContactUs />
        </FadeIn>
      </section>

      {/* Map */}
      <section className="bg-brand-light">
        <FadeIn delay={0.35}>
          <MapSection />
        </FadeIn>
      </section>

      {/* Footer */}
      <FadeIn delay={0.45}>
        <Footer />
      </FadeIn>
    </>
  );
};
