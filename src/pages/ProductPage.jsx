import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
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

      <section className="min-h-screen bg-[#f0e8dc] flex items-center pt-28 pb-20">
        <div className="w-full max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* LEFT — Text */}
            <div className="flex flex-col gap-6 min-w-0 w-full">
              <h1
                className="text-5xl font-semibold text-[#2c2118] leading-tight"
                style={{ fontFamily: '"Playfair Display", serif' }}
              >
                {product.title}
              </h1>
              <div className="w-12 h-[2px] bg-[#a08060]" />
              <p className="text-[#7a6550] text-lg leading-relaxed">
                {product.description}
              </p>
              <button
                onClick={() => navigate(`/book?category=${slug}`)}
                className="primary-btn"
              >
                Request Appointment
              </button>
            </div>

            {/* RIGHT — Slider */}
            <div className="min-w-0 w-full rounded-2xl overflow-hidden shadow-lg relative">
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
                      className="w-full h-[420px] object-cover"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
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
      <Footer />
    </>
  );
};
