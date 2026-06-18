import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { FadeIn } from "../components/FadeIn";

export const BookingPage = () => {
  const [errors, setErrors] = useState({});
  const query = new URLSearchParams(useLocation().search);
  const rawCategory = query.get("category") || "general";

  const category = rawCategory.charAt(0).toUpperCase() + rawCategory.slice(1);

  const [sent, setSent] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (sent) {
      const timer = setTimeout(() => setSent(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [sent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();

    let newErrors = {};

    if (name.length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const message = `Hello, I’m interested in ${category}. Please contact me.

Name: ${name}
Phone: ${phone}`;

    const whatsappUrl = `https://wa.me/918910978324?text=${encodeURIComponent(message)}`;

    form.reset();
    setSent(true);

    window.open(whatsappUrl, "_blank");
  };

  return (
    <>
      <Navbar />

      <section className="booking-section">
        <div className="booking-container">
          <FadeIn>
            <h1 className="booking-title">Book {category} Consultation</h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="booking-subtitle">
              Share your details and we’ll connect with you instantly on
              WhatsApp
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <form onSubmit={handleSubmit} className="booking-form">
              <label htmlFor="booking-name" className="sr-only">
                Your name
              </label>

              <input
                id="booking-name"
                type="text"
                name="name"
                placeholder="Your Name"
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "booking-name-error" : undefined
                }
                className={errors.name ? "input-error" : ""}
              />

              {errors.name && (
                <p id="booking-name-error" className="error-text" role="alert">
                  {errors.name}
                </p>
              )}

              <label htmlFor="booking-phone" className="sr-only">
                Phone number
              </label>

              <input
                id="booking-phone"
                type="tel"
                name="phone"
                placeholder="Phone Number"
                autoComplete="tel"
                inputMode="numeric"
                maxLength="10"
                required
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? "booking-phone-error" : undefined
                }
                className={errors.phone ? "input-error" : ""}
              />

              {errors.phone && (
                <p id="booking-phone-error" className="error-text" role="alert">
                  {errors.phone}
                </p>
              )}

              <label htmlFor="booking-email" className="sr-only">
                Email address (optional)
              </label>

              <input
                id="booking-email"
                type="email"
                name="email"
                placeholder="Email (optional)"
                autoComplete="email"
              />

              <button type="submit" className="booking-btn">
                Request Appointment
              </button>

              {sent && (
                <p className="booking-success" role="status" aria-live="polite">
                  Redirecting to WhatsApp... ✅
                </p>
              )}
            </form>
          </FadeIn>

          <FadeIn delay={0.3}>
            <a
              href="https://wa.me/918910978324"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-direct-btn"
            >
              Or chat directly on WhatsApp
            </a>
          </FadeIn>
        </div>
      </section>

      <FadeIn delay={0.4}>
        <Footer />
      </FadeIn>
    </>
  );
};
