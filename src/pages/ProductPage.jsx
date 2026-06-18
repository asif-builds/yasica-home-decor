import { useParams, useNavigate } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ContactUs } from "../components/ContactUs";
import { MapSection } from "../components/MapSection";
import { productData } from "../data/Data";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { FadeIn } from "../components/FadeIn";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export const ProductPage = () => {
  const { slug } = useParams();
  const product = productData[slug];

  const navigate = useNavigate();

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

      <FadeIn>
        <section className="product-page">
          <div className="product-container">
            <div className="product-grid">
              {/* LEFT — Text */}
              <div className="product-content">
                <h1 className="section-title">{product.title}</h1>

                <div className="product-divider" />

                <p className="product-description">{product.description}</p>

                <button
                  onClick={() => navigate(`/book?category=${slug}`)}
                  className="primary-btn"
                >
                  Request Appointment
                </button>
              </div>

              {/* RIGHT — Slider */}
              <div className="product-slider-wrapper">
                <Swiper
                  modules={[Navigation, Pagination]}
                  navigation
                  pagination={{ clickable: true }}
                  spaceBetween={0}
                  slidesPerView={1}
                  className="product-swiper"
                >
                  {product.images.map((img, index) => (
                    <SwiperSlide key={index}>
                      <img
                        src={img}
                        alt={`${product.title} view ${index + 1}`}
                        width="800"
                        height="420"
                        loading={index === 0 ? "eager" : "lazy"}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        decoding="async"
                        className="product-slide-image"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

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

      <FadeIn delay={0.5}>
        <Footer />
      </FadeIn>
    </>
  );
};
