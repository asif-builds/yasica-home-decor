import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { testimonials } from "../data/Data";

export const Testimonials = () => {
  return (
    <section className="testimonial-section">
      <button className="slider-arrow prev-btn left-4 md:left-8">‹</button>
      <button className="slider-arrow next-btn right-4 md:right-8">›</button>

      <Swiper
        modules={[Navigation, Pagination]}
        navigation={{
          nextEl: ".next-btn",
          prevEl: ".prev-btn",
        }}
        pagination={{
          clickable: true,
          el: ".swiper-pagination-custom",
        }}
        loop={true}
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.number}>
            <div className="testimonial-container">
              {/* Image — full width wrapper forces centering */}
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="testimonial-image"
                />
              </div>

              <div className="testimonial-content">
                <h2 className="about-title mb-6 md:mb-10">
                  Customer Testimonial
                </h2>

                <div className="relative">
                  <span className="testimonial-quote-icon -left-10 -top-6">
                    "
                  </span>
                  <p className="testimonial-text">{item.review}</p>
                  <span className="testimonial-quote-icon -bottom-10 right-0">
                    "
                  </span>
                </div>

                <p className="testimonial-author">
                  — {item.name || item.title}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Dots — mobile only */}
      <div
        className="swiper-pagination-custom md:hidden"
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "8px",
          marginTop: "24px",
        }}
      />
    </section>
  );
};
