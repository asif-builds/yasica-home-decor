import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import { testimonials } from "../data/Data";

export const Testimonials = () => {
  return (
    <section className="testimonial-section">
      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".next-btn",
          prevEl: ".prev-btn",
        }}
        loop={true}
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.number}>
            <div className="testimonial-container">
              {/* Left Side: Image */}
              <div className="flex-shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="testimonial-image"
                />
              </div>

              {/* Right Side: Text */}
              <div className="testimonial-content">
                <h2 className="about-title mb-10">Customer Testimonial</h2>

                <div className="relative">
                  <span className="testimonial-quote-icon -left-10 -top-6">
                    “
                  </span>

                  <p className="testimonial-text">{item.review}</p>

                  <span className="testimonial-quote-icon -bottom-10 right-0">
                    ”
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

      {/* Navigation Controls */}
      <button className="slider-arrow prev-btn left-4 md:left-8">‹</button>
      <button className="slider-arrow next-btn right-4 md:right-8">›</button>
    </section>
  );
};
